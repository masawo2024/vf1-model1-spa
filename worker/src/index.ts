/**
 * VF1 Model 1 SPA — Cloudflare Workers + Durable Objects Signaling & Relay Server
 *
 * Free-Plan Friendly Architecture:
 *   - Uses SQLite-backed Durable Objects + WebSocket Hibernation API (`acceptWebSocket`).
 *   - Primary transport is WebRTC DataChannel (LAN direct on same Wi-Fi, P2P or Cloudflare TURN over Internet).
 *   - During normal WebRTC matches, this Worker handles ONLY ~15 signaling messages per match (well within 100k req/day Free tier).
 *   - If strict firewalls block WebRTC (and TURN secrets aren't configured yet), clients automatically fall back
 *     to throttled WebSocket relay through this same Durable Object so matches still connect reliably.
 *   - Supports 1 Host (1P), 1 Guest (2P), and up to 8 Spectators per room (`VF-XXXX`).
 */

export interface Env {
  ROOMS: DurableObjectNamespace;
  TURN_KEY_ID?: string;
  TURN_API_TOKEN?: string;
}

type PeerRole = 'host' | 'guest' | 'spectator';

interface PeerAttachment {
  peerId: string;
  role: PeerRole;
  joinedAt: number;
}

const MAX_SPECTATORS = 8;

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

function normalizeRoomCode(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
  if (cleaned.length < 2 || cleaned.length > 20) return null;
  return cleaned;
}

interface IceServerConfig {
  urls: string | string[];
  username?: string;
  credential?: string;
}

async function fetchIceServers(env: Env): Promise<{ iceServers: IceServerConfig[]; hasTurn: boolean }> {
  const baseServers: IceServerConfig[] = [
    { urls: 'stun:stun.cloudflare.com:3478' },
    { urls: 'stun:stun.l.google.com:19302' },
  ];
  if (!env.TURN_KEY_ID || !env.TURN_API_TOKEN) {
    return { iceServers: baseServers, hasTurn: false };
  }
  try {
    const res = await fetch(
      `https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(env.TURN_KEY_ID)}/credentials/generate-ice-servers`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.TURN_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ttl: 3600 }),
      }
    );
    if (!res.ok) {
      return { iceServers: baseServers, hasTurn: false };
    }
    const payload = (await res.json()) as { iceServers?: IceServerConfig | IceServerConfig[] };
    const turnList = Array.isArray(payload.iceServers)
      ? payload.iceServers
      : payload.iceServers
        ? [payload.iceServers]
        : [];
    if (turnList.length > 0) {
      return { iceServers: [...baseServers, ...turnList], hasTurn: true };
    }
  } catch {
    // Fall back to public STUN cleanly
  }
  return { iceServers: baseServers, hasTurn: false };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    if (url.pathname === '/' || url.pathname === '/health') {
      return jsonResponse({
        ok: true,
        service: 'vf1-versus-relay',
        hasTurn: Boolean(env.TURN_KEY_ID && env.TURN_API_TOKEN),
      });
    }

    if (url.pathname === '/ice') {
      const ice = await fetchIceServers(env);
      return jsonResponse(ice);
    }

    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
        return jsonResponse({ error: 'Expected WebSocket upgrade' }, 426);
      }
      const room = normalizeRoomCode(url.searchParams.get('room'));
      if (!room) {
        return jsonResponse({ error: 'Invalid room code' }, 400);
      }
      const id = env.ROOMS.idFromName(room);
      const stub = env.ROOMS.get(id);
      return stub.fetch(request);
    }

    return jsonResponse({ error: 'Not Found' }, 404);
  },
};

export class Vf1Room {
  private readonly state: DurableObjectState;

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  private getPeers(): Array<{ ws: WebSocket; meta: PeerAttachment }> {
    const out: Array<{ ws: WebSocket; meta: PeerAttachment }> = [];
    for (const ws of this.state.getWebSockets()) {
      try {
        const meta = ws.deserializeAttachment() as PeerAttachment | null;
        if (meta && meta.peerId) {
          out.push({ ws, meta });
        }
      } catch {
        // ignore detached socket
      }
    }
    return out;
  }

  private safeSend(ws: WebSocket, msg: unknown): void {
    try {
      ws.send(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } catch {
      // socket already closing
    }
  }

  private broadcastRoomInfo(roomCode: string, excludeWs?: WebSocket): void {
    const peers = excludeWs ? this.getPeers().filter((p) => p.ws !== excludeWs) : this.getPeers();
    const hasHost = peers.some((p) => p.meta.role === 'host');
    const hasGuest = peers.some((p) => p.meta.role === 'guest');
    const spectators = peers.filter((p) => p.meta.role === 'spectator').map((p) => p.meta.peerId);
    const payload = JSON.stringify({
      type: 'room_info',
      room: roomCode,
      hasHost,
      hasGuest,
      spectatorCount: spectators.length,
      spectators,
    });
    for (const p of peers) {
      this.safeSend(p.ws, payload);
    }
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const roomCode = normalizeRoomCode(url.searchParams.get('room')) ?? 'VF-0000';
    const rawRole = (url.searchParams.get('role') || 'guest').toLowerCase();
    const role: PeerRole =
      rawRole === 'host' ? 'host' : rawRole === 'spectator' ? 'spectator' : 'guest';

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    const existing = this.getPeers();
    const hostPeer = existing.find((p) => p.meta.role === 'host');
    const guestPeer = existing.find((p) => p.meta.role === 'guest');
    const specPeers = existing.filter((p) => p.meta.role === 'spectator');

    let rejectCode = '';
    let rejectMessage = '';
    let peerId = '';

    if (role === 'host') {
      if (hostPeer) {
        rejectCode = 'room_exists';
        rejectMessage = 'このルーム番号はすでに使用中です。別のルーム番号を作成してください。';
      } else {
        peerId = 'host';
      }
    } else if (role === 'guest') {
      if (!hostPeer) {
        rejectCode = 'no_host';
        rejectMessage = '指定されたルーム番号が見つかりません（ホストがまだ作成していません）。';
      } else if (guestPeer) {
        rejectCode = 'room_full';
        rejectMessage = '対戦枠は満員です。「観戦参加」で観戦できます。';
      } else {
        peerId = 'guest';
      }
    } else {
      if (!hostPeer) {
        rejectCode = 'no_host';
        rejectMessage = '指定されたルーム番号が見つかりません（ホストがまだ作成していません）。';
      } else if (specPeers.length >= MAX_SPECTATORS) {
        rejectCode = 'spectators_full';
        rejectMessage = `観戦枠（最大${MAX_SPECTATORS}名）が満員です。`;
      } else {
        const usedIds = new Set(specPeers.map((p) => p.meta.peerId));
        for (let i = 1; i <= MAX_SPECTATORS + 16; i++) {
          const cand = `spec-${i}`;
          if (!usedIds.has(cand)) {
            peerId = cand;
            break;
          }
        }
      }
    }

    if (rejectCode) {
      server.accept();
      this.safeSend(server, { type: 'error', code: rejectCode, message: rejectMessage });
      try {
        server.close(4000, rejectCode);
      } catch {
        // ignore
      }
      return new Response(null, { status: 101, webSocket: client });
    }

    const meta: PeerAttachment = { peerId, role, joinedAt: Date.now() };
    this.state.acceptWebSocket(server, [roomCode, role, peerId]);
    server.serializeAttachment(meta);

    // Welcome new peer
    this.safeSend(server, {
      type: 'welcome',
      room: roomCode,
      peerId,
      role,
    });

    // Notify host immediately when a guest or spectator joins so host initiates WebRTC Offer
    if (role !== 'host' && hostPeer) {
      this.safeSend(hostPeer.ws, {
        type: 'peer_joined',
        peerId,
        role,
      });
    }

    this.broadcastRoomInfo(roomCode);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== 'string') return;
    let sender: PeerAttachment | null = null;
    try {
      sender = ws.deserializeAttachment() as PeerAttachment | null;
    } catch {
      return;
    }
    if (!sender) return;

    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(message) as Record<string, unknown>;
    } catch {
      return;
    }

    const type = String(msg.type || '');
    if (type === 'ping') {
      this.safeSend(ws, { type: 'pong', ts: msg.ts });
      return;
    }

    const peers = this.getPeers();

    // Targeted WebRTC signaling (Offer / Answer / ICE Candidate)
    if (type === 'rtc_offer' || type === 'rtc_answer' || type === 'rtc_ice') {
      const targetId = String(msg.to || '');
      const target = peers.find((p) => p.meta.peerId === targetId);
      if (target) {
        this.safeSend(target.ws, {
          ...msg,
          from: sender.peerId,
          fromRole: sender.role,
        });
      }
      return;
    }

    // Automatic fallback WebSocket relay (used ONLY when WebRTC DataChannel cannot connect)
    if (type === 'relay_input' && sender.role === 'guest') {
      const host = peers.find((p) => p.meta.role === 'host');
      if (host) {
        this.safeSend(host.ws, { type: 'relay_input', from: sender.peerId, payload: msg.payload });
      }
      return;
    }

    if ((type === 'relay_frame' || type === 'relay_ctrl') && sender.role === 'host') {
      const targetId = typeof msg.to === 'string' && msg.to ? msg.to : '';
      const rawOut = JSON.stringify({ type, from: 'host', payload: msg.payload });
      for (const p of peers) {
        if (p.meta.peerId === 'host') continue;
        if (targetId && p.meta.peerId !== targetId) continue;
        this.safeSend(p.ws, rawOut);
      }
      return;
    }

    if (type === 'relay_ctrl' && sender.role !== 'host') {
      const host = peers.find((p) => p.meta.role === 'host');
      if (host) {
        this.safeSend(host.ws, {
          type: 'relay_ctrl',
          from: sender.peerId,
          fromRole: sender.role,
          payload: msg.payload,
        });
      }
    }
  }

  private handleDisconnect(ws: WebSocket): void {
    let departed: PeerAttachment | null = null;
    try {
      departed = ws.deserializeAttachment() as PeerAttachment | null;
    } catch {
      // ignore
    }
    const tags = this.state.getTags(ws);
    const roomCode = tags[0] || 'VF-0000';
    if (!departed) return;

    const remaining = this.getPeers().filter((p) => p.ws !== ws);
    if (departed.role === 'host') {
      const closedMsg = JSON.stringify({
        type: 'host_closed',
        message: 'ホストがルームを終了しました。',
      });
      for (const p of remaining) {
        this.safeSend(p.ws, closedMsg);
      }
    } else {
      const host = remaining.find((p) => p.meta.role === 'host');
      if (host) {
        this.safeSend(host.ws, {
          type: 'peer_left',
          peerId: departed.peerId,
          role: departed.role,
        });
      }
      this.broadcastRoomInfo(roomCode, ws);
    }
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    this.handleDisconnect(ws);
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.handleDisconnect(ws);
  }
}
