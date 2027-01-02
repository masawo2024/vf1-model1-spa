/**
 * VF1 Model 1 SPA — Host-Authoritative 60Hz Online Versus & Spectator Netcode
 *
 * Transport Architecture:
 *   - Signaling & Room Directory: Cloudflare Workers + SQLite Durable Objects (`/ws?room=VF-XXXX&role=...`)
 *   - Primary 60Hz Gameplay Transport: WebRTC DataChannel
 *       - `rt` channel (`ordered: false, maxRetransmits: 0`): UDP-like 60Hz state frames & guest inputs
 *       - `ctrl` channel (`ordered: true`): reliable match config, character picks, rematch, pause, MultiPCM SFX
 *   - Same Wi-Fi / LAN: WebRTC automatically selects local host ICE candidates (2–8ms direct LAN)
 *   - Internet / Mobile CGNAT: Uses Cloudflare Realtime TURN (`/ice`) when configured, or automatically
 *     falls back to Worker WebSocket relay (30Hz throttled) if P2P cannot open within 4.5s!
 */

import type {
  CombatRenderFrame,
  CombatSfxEvent,
  FighterInput,
  FighterState,
  MatchHudSnapshot,
} from '../game/combatEngine';

export type NetRole = 'offline' | 'host' | 'guest' | 'spectator';
export type NetTransportKind = 'connecting' | 'p2p_lan' | 'p2p' | 'turn' | 'ws_relay';

export const NET_SERVER_URL_STORAGE_KEY = 'vf1_net_server_url_v1';
export const NET_PLAYER_NAME_STORAGE_KEY = 'vf1_player_name_v1';
export const DEFAULT_NET_SERVER_URL = 'https://vf1-versus-relay.musicawa.workers.dev';
export const DEFAULT_NET_ROOM_CODE = 'VF-1234';

// 16-bit input bitmask layout (bits 0..6 = held state, bits 7..14 = rising edges)
const BIT_FWD = 1 << 0;
const BIT_BACK = 1 << 1;
const BIT_UP = 1 << 2;
const BIT_DOWN = 1 << 3;
const BIT_P = 1 << 4;
const BIT_K = 1 << 5;
const BIT_G = 1 << 6;
const BIT_P_EDGE = 1 << 7;
const BIT_K_EDGE = 1 << 8;
const BIT_G_EDGE = 1 << 9;
const BIT_THR_EDGE = 1 << 10;
const BIT_PK_EDGE = 1 << 11;
const BIT_KG_EDGE = 1 << 12;
const BIT_DASH_EDGE = 1 << 13;
const BIT_BACKSTEP_EDGE = 1 << 14;
export const NET_INPUT_EDGE_MASK =
  BIT_P_EDGE |
  BIT_K_EDGE |
  BIT_G_EDGE |
  BIT_THR_EDGE |
  BIT_PK_EDGE |
  BIT_KG_EDGE |
  BIT_DASH_EDGE |
  BIT_BACKSTEP_EDGE;

export function packFighterInputMask(inp: FighterInput): number {
  let m = 0;
  if (inp.forward) m |= BIT_FWD;
  if (inp.back) m |= BIT_BACK;
  if (inp.up) m |= BIT_UP;
  if (inp.down) m |= BIT_DOWN;
  if (inp.p) m |= BIT_P;
  if (inp.k) m |= BIT_K;
  if (inp.g) m |= BIT_G;
  if (inp.pPressed) m |= BIT_P_EDGE;
  if (inp.kPressed) m |= BIT_K_EDGE;
  if (inp.gPressed) m |= BIT_G_EDGE;
  if (inp.throwPressed) m |= BIT_THR_EDGE;
  if (inp.pkPressed) m |= BIT_PK_EDGE;
  if (inp.kgPressed) m |= BIT_KG_EDGE;
  if (inp.dashFwdPressed) m |= BIT_DASH_EDGE;
  if (inp.backstepPressed) m |= BIT_BACKSTEP_EDGE;
  return m;
}

export function unpackFighterInputMask(mask: number, out: FighterInput): FighterInput {
  out.forward = (mask & BIT_FWD) !== 0;
  out.back = (mask & BIT_BACK) !== 0;
  out.up = (mask & BIT_UP) !== 0;
  out.down = (mask & BIT_DOWN) !== 0;
  out.p = (mask & BIT_P) !== 0;
  out.k = (mask & BIT_K) !== 0;
  out.g = (mask & BIT_G) !== 0;
  out.pPressed = (mask & BIT_P_EDGE) !== 0;
  out.kPressed = (mask & BIT_K_EDGE) !== 0;
  out.gPressed = (mask & BIT_G_EDGE) !== 0;
  out.throwPressed = (mask & BIT_THR_EDGE) !== 0;
  out.pkPressed = (mask & BIT_PK_EDGE) !== 0;
  out.kgPressed = (mask & BIT_KG_EDGE) !== 0;
  out.dashFwdPressed = (mask & BIT_DASH_EDGE) !== 0;
  out.backstepPressed = (mask & BIT_BACKSTEP_EDGE) !== 0;
  return out;
}

export function generateRoomCode(): string {
  const num = 1000 + Math.floor(Math.random() * 9000);
  return `VF-${num}`;
}

export function normalizeRoomCodeInput(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
  if (!cleaned) return '';
  if (/^\d{4}$/.test(cleaned)) return `VF-${cleaned}`;
  return cleaned;
}

export function normalizeServerHttpUrl(raw: string): string {
  let u = raw.trim();
  if (!u) return '';
  if (u.startsWith('ws://')) u = 'http://' + u.slice(5);
  else if (u.startsWith('wss://')) u = 'https://' + u.slice(6);
  else if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  return u.replace(/\/+$/, '');
}

/** Compact deterministic render snapshot of one FighterState (omits zero/default fields to keep packets ~300 bytes!) */
export interface NetFighterState {
  fid: string;
  x: number;
  y: number;
  z: number;
  vx?: number;
  vy?: number;
  vz?: number;
  yaw: number;
  st: FighterState['state'];
  sf: number;
  mid?: FighterState['moveId'];
  mf?: number;
  hsl?: number;
  ptd?: number;
  alb?: number;
  gk?: FighterState['getupKind'];
  rk?: FighterState['ringoutKind'];
  jak?: FighterState['jumpAttackKind'];
  p1f?: number;
  gbc?: number;
  gbf?: number;
  gbt?: number;
  tai?: string;
  ats?: FighterState['activeThrowSlot'];
  vv?: 0 | 1 | 2;
  hat?: number;
  hi?: [number, number, number];
  dhr?: number;
  pih?: number;
  plf?: number;
  ph6?: number;
  pi6?: number;
  jd?: number;
}

const r3 = (n: number): number => Math.round(n * 1000) / 1000;
const r2 = (n: number): number => Math.round(n * 100) / 100;

export function packNetFighter(f: FighterState): NetFighterState {
  const out: NetFighterState = {
    fid: f.fighterId,
    x: r3(f.x),
    y: r3(f.y),
    z: r3(f.z),
    yaw: r3(f.facingYaw),
    st: f.state,
    sf: f.stateFrame,
  };
  if (f.vx !== 0) out.vx = r2(f.vx);
  if (f.vy !== 0) out.vy = r2(f.vy);
  if (f.vz !== 0) out.vz = r2(f.vz);
  if (f.moveId) out.mid = f.moveId;
  if (f.moveFrame) out.mf = f.moveFrame;
  if (f.hitstunLow) out.hsl = 1;
  if (f.postThrowDown) out.ptd = 1;
  if (f.airLandBounce) out.alb = 1;
  if (f.victoryVariant) out.vv = f.victoryVariant;
  if (f.hatKnockedOff) out.hat = 1;
  if (f.downHitReactFrames) out.dhr = f.downHitReactFrames;
  if (f.pounceIsHigh) out.pih = 1;
  if (f.pounceLandedAtFrame) out.plf = f.pounceLandedAtFrame;
  if (f.pounceHold66F) out.ph6 = f.pounceHold66F;
  if (f.pounceImpact670) out.pi6 = f.pounceImpact670;
  if (f.jumpDur60) out.jd = f.jumpDur60;
  if (f.getupKind) out.gk = f.getupKind;
  if (f.ringoutKind) out.rk = f.ringoutKind;
  if (f.jumpAttackKind) out.jak = f.jumpAttackKind;
  if (f.p1IsFar !== undefined) out.p1f = f.p1IsFar ? 1 : 0;
  if (f.guardBlockClipId) out.gbc = f.guardBlockClipId;
  if (f.guardBlockFrames) out.gbf = f.guardBlockFrames;
  if (f.guardBlockTotal) out.gbt = f.guardBlockTotal;
  if (f.throwAttackerId) out.tai = f.throwAttackerId;
  if (f.activeThrowSlot) out.ats = f.activeThrowSlot;
  if (f.hatKnockImpulse) {
    out.hi = [r2(f.hatKnockImpulse[0]), r2(f.hatKnockImpulse[1]), r2(f.hatKnockImpulse[2])];
  }
  return out;
}

export function applyNetFighter(dst: FighterState, src: NetFighterState): void {
  dst.fighterId = src.fid;
  dst.x = src.x;
  dst.y = src.y;
  dst.z = src.z;
  dst.vx = src.vx ?? 0;
  dst.vy = src.vy ?? 0;
  dst.vz = src.vz ?? 0;
  dst.facingYaw = src.yaw;
  dst.state = src.st;
  dst.stateFrame = src.sf;
  dst.moveId = src.mid ?? null;
  dst.moveFrame = src.mf ?? 0;
  dst.hitstunLow = src.hsl === 1;
  dst.postThrowDown = src.ptd === 1;
  dst.airLandBounce = src.alb === 1;
  if (src.gk !== undefined) dst.getupKind = src.gk;
  dst.ringoutKind = src.rk;
  dst.jumpAttackKind = src.jak;
  dst.p1IsFar = src.p1f !== undefined ? src.p1f === 1 : undefined;
  dst.guardBlockClipId = src.gbc ?? 0;
  dst.guardBlockFrames = src.gbf ?? 0;
  dst.guardBlockTotal = src.gbt ?? 0;
  dst.throwAttackerId = src.tai;
  dst.activeThrowSlot = src.ats;
  dst.victoryVariant = src.vv ?? 0;
  dst.hatKnockedOff = src.hat === 1;
  dst.hatKnockImpulse = src.hi ? [src.hi[0], src.hi[1], src.hi[2]] : null;
  dst.downHitReactFrames = src.dhr ?? 0;
  dst.pounceIsHigh = src.pih === 1;
  dst.pounceLandedAtFrame = src.plf ?? 0;
  dst.pounceHold66F = src.ph6 ?? 0;
  dst.pounceImpact670 = src.pi6 ?? 0;
  dst.jumpDur60 = src.jd ?? 0;
  dst.directRomMotion = undefined;
}

export interface NetFramePacket {
  t: 'f';
  seq: number;
  p1: NetFighterState;
  p2: NetFighterState;
  /** Included ONLY on HP/phase/move/banner changes + 1Hz keyframe (NOT on centisecond ticks — cuts size ~75%!) */
  hud?: MatchHudSnapshot;
  /** Compact timer fields sent every tick so centisecond updates never force full HUD JSON! */
  ts: number;
  tc: number;
  sh?: number;
  rp?: number;
  rw?: 0 | 1 | -1;
  ip?: number;
  rn: number;
  f1r: number;
  w1: number;
  w2: number;
  s1?: number;
  s2?: number;
}

export interface NetQueueEntry {
  peerId: string;
  name: string;
}

export interface NetSpectatorEntry {
  peerId: string;
  name: string;
  queued: boolean;
}

export interface NetMatchConfig {
  p1Id: string;
  p2Id: string;
  p1PlayerName?: string;
  p2PlayerName?: string;
  stageRingId: string;
  ringSize: string;
  roundsToWin: number;
  roundTimerSec: number;
  vsWinsP1: number;
  vsWinsP2: number;
  p1Streak?: number;
  p2Streak?: number;
  activeP1PeerId?: string;
  activeP2PeerId?: string;
  queue?: NetQueueEntry[];
  spectators?: NetSpectatorEntry[];
  pendingTurnPeerId?: string;
  pendingTurnSlot?: 1 | 2;
  rematchReadyPeerIds?: string[];
  matchRevision?: number;
  inMatch: boolean;
}

export type NetCtrlMessage =
  | { kind: 'match_config'; config: NetMatchConfig }
  | { kind: 'sfx'; events: CombatSfxEvent[] }
  | { kind: 'peer_hello'; name: string; fighterId: string; wantsQueue: boolean }
  | { kind: 'guest_pick'; p2Id: string; ready: boolean; p2PlayerName?: string }
  | { kind: 'turn_confirm'; fighterId: string; name: string }
  | { kind: 'yield_to_queue' }
  | { kind: 'rematch_char_req'; fighterId: string; name?: string }
  | { kind: 'lobby_req' }
  | { kind: 'rematch_req' }
  | { kind: 'pause_state'; paused: boolean }
  | { kind: 'input'; m: number; s: number };

export interface NetStatusSnapshot {
  connected: boolean;
  role: NetRole;
  roomCode: string;
  peerId: string;
  hasHost: boolean;
  hasGuest: boolean;
  spectatorCount: number;
  transport: NetTransportKind;
  pingMs: number | null;
  errorText: string;
}

interface PeerLink {
  peerId: string;
  role: 'host' | 'guest' | 'spectator';
  pc: RTCPeerConnection | null;
  ctrlDc: RTCDataChannel | null;
  rtDc: RTCDataChannel | null;
  useWsFallback: boolean;
  fallbackTimer: number | null;
  transport: NetTransportKind;
}

export interface VersusNetCallbacks {
  onStatus: (status: NetStatusSnapshot) => void;
  onRemoteInput: (fromPeerId: string, mask: number, seq: number) => void;
  onRemoteFrame: (frame: NetFramePacket) => void;
  onCtrl: (msg: NetCtrlMessage, fromPeerId: string) => void;
  onPeerJoined?: (peerId: string, role: 'guest' | 'spectator') => void;
  onPeerLeft?: (peerId: string, role: 'guest' | 'spectator') => void;
  onHostClosed?: (reason: string) => void;
  onAutoQueuedAsSpectator?: () => void;
}

export class VersusNetClient {
  private ws: WebSocket | null = null;
  private role: NetRole = 'offline';
  private roomCode = '';
  private peerId = '';
  private hasHost = false;
  private hasGuest = false;
  private spectatorCount = 0;
  private pingMs: number | null = null;
  private errorText = '';
  private iceServers: RTCIceServer[] = [
    { urls: 'stun:stun.cloudflare.com:3478' },
    { urls: 'stun:stun.l.google.com:19302' },
  ];
  private peers = new Map<string, PeerLink>();
  private activePlayerPeerIds = new Set<string>(['guest']);
  private lastConnectOpts: {
    serverUrl: string;
    roomCode: string;
    role: 'host' | 'guest' | 'spectator';
    autoQueueOnFull?: boolean;
  } | null = null;
  private switchingToAutoQueue = false;
  private pingTimer: number | null = null;
  private pingTickCount = 0;
  private lastCtrlFrameSeq = 0;
  private lastSentHudSig = '';
  private lastFullHudSeq = -999;
  private lastSentPlayerMask = -1;
  private readonly cb: VersusNetCallbacks;

  constructor(cb: VersusNetCallbacks) {
    this.cb = cb;
  }

  public getRole(): NetRole {
    return this.role;
  }

  public getPeerId(): string {
    return this.peerId;
  }

  public getRoomCode(): string {
    return this.roomCode;
  }

  /**
   * Host-only: specify which remote peerId(s) currently hold active 1P / 2P player slots
   * so they receive full 60Hz frame streaming while spectators/queued waiters stay on 30Hz staggered!
   */
  public setActivePlayerPeerIds(p1PeerId: string, p2PeerId: string): void {
    this.activePlayerPeerIds.clear();
    if (p1PeerId && p1PeerId !== 'host') this.activePlayerPeerIds.add(p1PeerId);
    if (p2PeerId && p2PeerId !== 'host') this.activePlayerPeerIds.add(p2PeerId);
  }

  public isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN && this.role !== 'offline';
  }

  public getStatus(): NetStatusSnapshot {
    let transport: NetTransportKind = 'connecting';
    if (this.role === 'host') {
      let activeLink: PeerLink | undefined;
      for (const pid of this.activePlayerPeerIds) {
        const found = this.peers.get(pid);
        if (found) {
          activeLink = found;
          break;
        }
      }
      if (activeLink) {
        transport = activeLink.transport;
      } else {
        const firstPeer = this.peers.values().next().value as PeerLink | undefined;
        transport = firstPeer ? firstPeer.transport : 'p2p_lan';
      }
    } else {
      const host = this.peers.get('host');
      if (host) transport = host.transport;
    }
    return {
      connected: this.isConnected(),
      role: this.role,
      roomCode: this.roomCode,
      peerId: this.peerId,
      hasHost: this.hasHost,
      hasGuest: this.role === 'host' ? this.peers.has('guest') : this.hasGuest,
      spectatorCount: this.spectatorCount,
      transport,
      pingMs: this.pingMs,
      errorText: this.errorText,
    };
  }

  private emitStatus(): void {
    this.cb.onStatus(this.getStatus());
  }

  public async connect(opts: {
    serverUrl: string;
    roomCode: string;
    role: 'host' | 'guest' | 'spectator';
    autoQueueOnFull?: boolean;
  }): Promise<void> {
    this.disconnect();
    const httpUrl = normalizeServerHttpUrl(opts.serverUrl);
    const room = normalizeRoomCodeInput(opts.roomCode);
    if (!httpUrl) {
      this.errorText = 'Cloudflare Workers サーバー URL を入力してください。';
      this.emitStatus();
      return;
    }
    if (!room) {
      this.errorText = 'ルーム番号（例: VF-4821）を入力してください。';
      this.emitStatus();
      return;
    }

    this.lastConnectOpts = { ...opts, serverUrl: httpUrl, roomCode: room };
    this.switchingToAutoQueue = false;
    this.role = opts.role;
    this.roomCode = room;
    this.errorText = '';
    this.pingMs = null;
    this.lastSentPlayerMask = -1;
    this.hasHost = opts.role === 'host';
    this.hasGuest = opts.role === 'guest';
    this.spectatorCount = 0;
    this.emitStatus();

    // 1. Fetch STUN + optional Cloudflare Realtime TURN ICE servers
    try {
      const controller = new AbortController();
      const tId = window.setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`${httpUrl}/ice`, { signal: controller.signal });
      window.clearTimeout(tId);
      if (res.ok) {
        const data = (await res.json()) as { iceServers?: RTCIceServer[] };
        if (Array.isArray(data.iceServers) && data.iceServers.length > 0) {
          this.iceServers = data.iceServers;
        }
      }
    } catch {
      // Continue with default public STUN cleanly
    }

    // 2. Open signaling WebSocket to Durable Object room
    const wsBase = httpUrl.replace(/^http:\/\//i, 'ws://').replace(/^https:\/\//i, 'wss://');
    const wsUrl = `${wsBase}/ws?room=${encodeURIComponent(room)}&role=${encodeURIComponent(opts.role)}`;

    try {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;

      ws.addEventListener('open', () => {
        this.emitStatus();
        this.startPingLoop();
      });

      ws.addEventListener('message', (ev) => {
        if (typeof ev.data !== 'string') return;
        this.handleWsMessage(ev.data);
      });

      ws.addEventListener('error', () => {
        if (this.ws !== ws) return;
        this.errorText = 'サーバーへの接続に失敗しました（URL・ネットワークを確認してください）。';
        this.emitStatus();
      });

      ws.addEventListener('close', () => {
        if (this.ws !== ws) return;
        if (this.switchingToAutoQueue) return;
        const wasOffline = this.role === 'offline';
        this.cleanupPeers();
        this.stopPingLoop();
        this.ws = null;
        if (!wasOffline && !this.errorText) {
          this.errorText = 'ルームから切断されました。';
        }
        this.role = 'offline';
        this.emitStatus();
      });
    } catch {
      this.role = 'offline';
      this.errorText = 'WebSocket の初期化に失敗しました。URL を確認してください。';
      this.emitStatus();
    }
  }

  public disconnect(silent = false): void {
    this.stopPingLoop();
    this.cleanupPeers();
    const ws = this.ws;
    this.ws = null;
    this.role = 'offline';
    this.peerId = '';
    this.hasHost = false;
    this.hasGuest = false;
    this.spectatorCount = 0;
    this.pingMs = null;
    if (!silent) this.errorText = '';
    if (ws) {
      try {
        ws.close(1000, 'user_disconnect');
      } catch {
        // ignore
      }
    }
    this.emitStatus();
  }

  private sendWs(msg: unknown): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(JSON.stringify(msg));
      } catch {
        // ignore
      }
    }
  }

  private startPingLoop(): void {
    this.stopPingLoop();
    this.pingTickCount = 0;
    this.pingTimer = window.setInterval(() => {
      const now = performance.now();
      this.pingTickCount++;
      let sentViaDc = false;
      if (this.role === 'guest' || this.role === 'spectator') {
        const host = this.peers.get('host');
        if (host?.rtDc && host.rtDc.readyState === 'open') {
          try {
            host.rtDc.send(JSON.stringify({ t: 'ping', ts: now }));
            sentViaDc = true;
          } catch {
            // fall through to WS ping
          }
        }
      } else if (this.role === 'host') {
        let pingTarget: PeerLink | undefined;
        for (const pid of this.activePlayerPeerIds) {
          const found = this.peers.get(pid);
          if (found?.rtDc && found.rtDc.readyState === 'open') {
            pingTarget = found;
            break;
          }
        }
        if (!pingTarget) {
          for (const p of this.peers.values()) {
            if (p.rtDc && p.rtDc.readyState === 'open') {
              pingTarget = p;
              break;
            }
          }
        }
        if (pingTarget?.rtDc && pingTarget.rtDc.readyState === 'open') {
          try {
            pingTarget.rtDc.send(JSON.stringify({ t: 'ping', ts: now }));
            sentViaDc = true;
          } catch {
            // fall through to WS ping
          }
        }
      }
      // Always send a lightweight WS keepalive every ~16s (even while WebRTC DataChannel is active)
      // so NAT routers / mobile Wi-Fi never silently drop the Host's signaling WebSocket mid-match!
      if (!sentViaDc) {
        this.sendWs({ type: 'ping', ts: now });
      } else if (this.pingTickCount % 4 === 0) {
        this.sendWs({ type: 'ping', ts: 0 });
      }
    }, 4000);
  }

  private stopPingLoop(): void {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  private cleanupPeers(): void {
    for (const p of this.peers.values()) {
      if (p.fallbackTimer !== null) window.clearTimeout(p.fallbackTimer);
      try {
        p.ctrlDc?.close();
        p.rtDc?.close();
        p.pc?.close();
      } catch {
        // ignore
      }
    }
    this.peers.clear();
  }

  private removePeer(peerId: string): void {
    const p = this.peers.get(peerId);
    if (!p) return;
    if (p.fallbackTimer !== null) window.clearTimeout(p.fallbackTimer);
    try {
      p.ctrlDc?.close();
      p.rtDc?.close();
      p.pc?.close();
    } catch {
      // ignore
    }
    this.peers.delete(peerId);
  }

  private async probeTransportKind(link: PeerLink): Promise<void> {
    if (!link.pc) return;
    try {
      const stats = await link.pc.getStats();
      let selectedLocalId = '';
      let selectedRemoteId = '';
      stats.forEach((rep) => {
        if (rep.type === 'transport' && rep.selectedCandidatePairId) {
          const pair = stats.get(rep.selectedCandidatePairId);
          if (pair) {
            selectedLocalId = pair.localCandidateId || '';
            selectedRemoteId = pair.remoteCandidateId || '';
          }
        }
      });
      if (!selectedLocalId) {
        stats.forEach((rep) => {
          if (rep.type === 'candidate-pair' && (rep.selected || rep.nominated) && rep.state === 'succeeded') {
            selectedLocalId = rep.localCandidateId || '';
            selectedRemoteId = rep.remoteCandidateId || '';
          }
        });
      }
      const lc = selectedLocalId ? stats.get(selectedLocalId) : null;
      const rc = selectedRemoteId ? stats.get(selectedRemoteId) : null;
      const lt = lc?.candidateType || '';
      const rt = rc?.candidateType || '';
      if (lt === 'relay' || rt === 'relay') {
        link.transport = 'turn';
      } else if (lt === 'host' && rt === 'host') {
        link.transport = 'p2p_lan';
      } else {
        link.transport = 'p2p';
      }
      this.emitStatus();
    } catch {
      link.transport = 'p2p';
      this.emitStatus();
    }
  }

  private wireDataChannel(link: PeerLink, dc: RTCDataChannel, isRt: boolean): void {
    if (isRt) link.rtDc = dc;
    else link.ctrlDc = dc;

    dc.addEventListener('open', () => {
      if (link.fallbackTimer !== null) {
        window.clearTimeout(link.fallbackTimer);
        link.fallbackTimer = null;
      }
      link.useWsFallback = false;
      link.transport = 'p2p';
      void this.probeTransportKind(link);
      this.emitStatus();
      if (this.role === 'host' && !isRt && (link.role === 'guest' || link.role === 'spectator')) {
        this.cb.onPeerJoined?.(link.peerId, link.role);
      }
    });

    dc.addEventListener('message', (ev) => {
      if (typeof ev.data !== 'string') return;
      this.handleDataPayload(ev.data, link.peerId, dc);
    });

    dc.addEventListener('close', () => {
      if (isRt && link.rtDc === dc) link.rtDc = null;
      if (!isRt && link.ctrlDc === dc) link.ctrlDc = null;
    });
  }

  private createPeerLink(peerId: string, role: 'host' | 'guest' | 'spectator', initiator: boolean): PeerLink {
    this.removePeer(peerId);
    const pc = new RTCPeerConnection({
      iceServers: this.iceServers,
      iceCandidatePoolSize: 0,
    });
    const link: PeerLink = {
      peerId,
      role,
      pc,
      ctrlDc: null,
      rtDc: null,
      useWsFallback: false,
      fallbackTimer: null,
      transport: 'connecting',
    };
    this.peers.set(peerId, link);

    // Automatic WS relay fallback if WebRTC fails to open within 4.5s (strict corporate/mobile NAT without TURN)
    link.fallbackTimer = window.setTimeout(() => {
      if (!link.rtDc || link.rtDc.readyState !== 'open') {
        link.useWsFallback = true;
        link.transport = 'ws_relay';
        this.emitStatus();
        if (this.role === 'host' && (link.role === 'guest' || link.role === 'spectator')) {
          this.cb.onPeerJoined?.(link.peerId, link.role);
        }
      }
    }, 4500);

    pc.addEventListener('icecandidate', (ev) => {
      if (ev.candidate) {
        this.sendWs({
          type: 'rtc_ice',
          to: peerId,
          candidate: ev.candidate.toJSON(),
        });
      }
    });

    pc.addEventListener('iceconnectionstatechange', () => {
      if (pc.iceConnectionState === 'failed') {
        link.useWsFallback = true;
        link.transport = 'ws_relay';
        this.emitStatus();
      }
    });

    if (initiator) {
      const ctrlDc = pc.createDataChannel('ctrl', { ordered: true });
      const rtDc = pc.createDataChannel('rt', { ordered: false, maxRetransmits: 0 });
      this.wireDataChannel(link, ctrlDc, false);
      this.wireDataChannel(link, rtDc, true);
      void pc
        .createOffer()
        .then((offer) => pc.setLocalDescription(offer))
        .then(() => {
          if (pc.localDescription) {
            this.sendWs({
              type: 'rtc_offer',
              to: peerId,
              sdp: pc.localDescription.toJSON(),
            });
          }
        })
        .catch(() => {
          link.useWsFallback = true;
          link.transport = 'ws_relay';
          this.emitStatus();
        });
    } else {
      pc.addEventListener('datachannel', (ev) => {
        const dc = ev.channel;
        this.wireDataChannel(link, dc, dc.label === 'rt');
      });
    }

    return link;
  }

  private handleWsMessage(raw: string): void {
    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return;
    }
    const type = String(msg.type || '');

    if (type === 'error') {
      const code = String(msg.code || '');
      const message = String(msg.message || '接続エラーが発生しました。');
      const isRoomFull =
        code === 'room_full' ||
        code === 'guest_taken' ||
        message.includes('満員') ||
        message.includes('参加中') ||
        message.includes('2P');
      // 3rd+ Challenger joining an active room: seamlessly reconnect as Spectator + Waiting Queue!
      if (
        this.role === 'guest' &&
        isRoomFull &&
        this.lastConnectOpts?.autoQueueOnFull &&
        !this.switchingToAutoQueue
      ) {
        this.switchingToAutoQueue = true;
        const { serverUrl, roomCode } = this.lastConnectOpts;
        this.cb.onAutoQueuedAsSpectator?.();
        void this.connect({
          serverUrl,
          roomCode,
          role: 'spectator',
          autoQueueOnFull: false,
        });
        return;
      }
      this.errorText = message;
      this.emitStatus();
      return;
    }

    if (type === 'welcome') {
      this.peerId = String(msg.peerId || '');
      this.roomCode = String(msg.room || this.roomCode);
      this.emitStatus();
      return;
    }

    if (type === 'room_info') {
      this.hasHost = Boolean(msg.hasHost);
      // On Host, active peer map is authoritative (prevents stale closing-socket room_info from reporting hasGuest=true!)
      this.hasGuest = this.role === 'host' ? this.peers.has('guest') : Boolean(msg.hasGuest);
      this.spectatorCount = Number(msg.spectatorCount || 0);
      this.emitStatus();
      return;
    }

    if (type === 'pong') {
      const ts = Number(msg.ts || 0);
      if (ts > 0) {
        const nextPing = Math.max(1, Math.round(performance.now() - ts));
        if (this.pingMs === null || Math.abs(nextPing - this.pingMs) >= 2) {
          this.pingMs = nextPing;
          this.emitStatus();
        }
      }
      return;
    }

    if (type === 'peer_joined' && this.role === 'host') {
      const pid = String(msg.peerId || '');
      const prole = msg.role === 'spectator' ? 'spectator' : 'guest';
      if (pid) {
        this.lastFullHudSeq = -999;
        this.createPeerLink(pid, prole, true);
        if (prole === 'guest') this.hasGuest = true;
        this.emitStatus();
        // Send initial match config via WS immediately too so peer gets setup right away
        this.cb.onPeerJoined?.(pid, prole);
      }
      return;
    }

    if (type === 'peer_left' && this.role === 'host') {
      const pid = String(msg.peerId || '');
      const prole = msg.role === 'spectator' ? 'spectator' : 'guest';
      this.removePeer(pid);
      if (prole === 'guest') this.hasGuest = false;
      this.emitStatus();
      this.cb.onPeerLeft?.(pid, prole);
      return;
    }

    if (type === 'host_closed') {
      const reason = String(msg.message || 'ホストがルームを終了しました。');
      this.errorText = reason;
      this.cb.onHostClosed?.(reason);
      this.disconnect(true);
      return;
    }

    if (type === 'rtc_offer') {
      const from = String(msg.from || 'host');
      const link = this.createPeerLink(from, 'host', false);
      const pc = link.pc;
      if (pc && msg.sdp) {
        void pc
          .setRemoteDescription(new RTCSessionDescription(msg.sdp as RTCSessionDescriptionInit))
          .then(() => pc.createAnswer())
          .then((answer) => pc.setLocalDescription(answer))
          .then(() => {
            if (pc.localDescription) {
              this.sendWs({
                type: 'rtc_answer',
                to: from,
                sdp: pc.localDescription.toJSON(),
              });
            }
          })
          .catch(() => {
            link.useWsFallback = true;
            link.transport = 'ws_relay';
            this.emitStatus();
          });
      }
      return;
    }

    if (type === 'rtc_answer') {
      const from = String(msg.from || '');
      const link = this.peers.get(from);
      if (link?.pc && msg.sdp) {
        void link.pc.setRemoteDescription(
          new RTCSessionDescription(msg.sdp as RTCSessionDescriptionInit)
        ).catch(() => {});
      }
      return;
    }

    if (type === 'rtc_ice') {
      const from = String(msg.from || '');
      const link = this.peers.get(from);
      if (link?.pc && msg.candidate) {
        void link.pc.addIceCandidate(new RTCIceCandidate(msg.candidate as RTCIceCandidateInit)).catch(() => {});
      }
      return;
    }

    if (type === 'relay_input' && this.role === 'host') {
      const from = String(msg.from || 'guest');
      const p = msg.payload as { m?: number; s?: number } | undefined;
      if (p && typeof p.m === 'number') {
        this.cb.onRemoteInput(from, p.m, p.s ?? 0);
      }
      return;
    }

    if (type === 'relay_frame' && this.role !== 'host') {
      const p = msg.payload as NetFramePacket | undefined;
      if (p && p.t === 'f') {
        this.cb.onRemoteFrame(p);
      }
      return;
    }

    if (type === 'relay_ctrl') {
      const from = String(msg.from || '');
      const p = msg.payload as NetCtrlMessage | undefined;
      if (p && p.kind === 'input' && this.role === 'host') {
        this.cb.onRemoteInput(from, p.m, p.s);
        return;
      }
      if (p && p.kind) {
        this.cb.onCtrl(p, from);
      }
    }
  }

  private handleDataPayload(raw: string, fromPeerId: string, replyDc: RTCDataChannel): void {
    let pkt: Record<string, unknown>;
    try {
      pkt = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return;
    }
    const t = pkt.t;
    if (t === 'ping') {
      try {
        replyDc.send(JSON.stringify({ t: 'pong', ts: pkt.ts }));
      } catch {
        // ignore
      }
      return;
    }
    if (t === 'pong') {
      const ts = Number(pkt.ts || 0);
      if (ts > 0) {
        const nextPing = Math.max(1, Math.round(performance.now() - ts));
        if (this.pingMs === null || Math.abs(nextPing - this.pingMs) >= 2) {
          this.pingMs = nextPing;
          this.emitStatus();
        }
      }
      return;
    }
    if (t === 'i' && this.role === 'host') {
      const m = Number(pkt.m || 0);
      const s = Number(pkt.s || 0);
      this.cb.onRemoteInput(fromPeerId, m, s);
      return;
    }
    if (t === 'f' && this.role !== 'host') {
      this.cb.onRemoteFrame(pkt as unknown as NetFramePacket);
      return;
    }
    if (t === 'c' && pkt.msg) {
      this.cb.onCtrl(pkt.msg as NetCtrlMessage, fromPeerId);
    }
  }

  /**
   * Active remote player (Guest OR promoted Spectator!) -> Host:
   * Send 16-bit packed FighterInput mask on every change + 6Hz heartbeat (0ms added lag, ~80% less CPU!).
   * Uses `rtDc` directly over WebRTC, or `relay_input` (guest) / `relay_ctrl` input (promoted spec-N) on WS fallback!
   */
  public sendPlayerInput(mask: number, seq: number): void {
    if (this.role !== 'guest' && this.role !== 'spectator') return;
    const changed = mask !== this.lastSentPlayerMask || (mask & NET_INPUT_EDGE_MASK) !== 0;
    if (!changed && seq % 10 !== 0) return;
    this.lastSentPlayerMask = mask;
    const host = this.peers.get('host');
    if (host?.rtDc && host.rtDc.readyState === 'open') {
      try {
        host.rtDc.send(JSON.stringify({ t: 'i', m: mask, s: seq }));
      } catch {
        // ignore transient drop
      }
    } else if (host?.useWsFallback || !host) {
      if (changed || seq % 15 === 0) {
        if (this.role === 'guest') {
          this.sendWs({ type: 'relay_input', payload: { m: mask, s: seq } });
        } else {
          this.sendWs({ type: 'relay_ctrl', payload: { kind: 'input', m: mask, s: seq } });
        }
      }
    }
  }

  /**
   * Host -> Active Players (60Hz) & Spectators/Queued Watchers (30Hz round-robin staggered):
   * - Dynamically checks `activePlayerPeerIds` so promoted `spec-N` fighters get 60Hz while non-active peers stay 30Hz!
   * - Omits redundant HUD payload on steady frames (~60% smaller JSON & lower CPU/DTLS overhead!)
   * - Sends strictly targeted WS fallback (`to: link.peerId`) so WebRTC peers NEVER get duplicate WS traffic!
   * - Tight backpressure drop on spectators (8KB) so a slow spectator NEVER degrades active player FPS!
   */
  public broadcastFrame(
    frame: CombatRenderFrame,
    hud: MatchHudSnapshot,
    p1FacingRight: boolean,
    vsWinsP1: number,
    vsWinsP2: number,
    p1Streak = 0,
    p2Streak = 0
  ): void {
    if (this.role !== 'host' || this.peers.size === 0) return;
    const seq = ++this.lastCtrlFrameSeq;

    // Decide which peers receive a frame on THIS tick BEFORE allocating/serializing anything!
    const dcTargets: PeerLink[] = [];
    const wsTargets: PeerLink[] = [];
    let specIdx = 0;
    for (const link of this.peers.values()) {
      const isActivePlayer = this.activePlayerPeerIds.has(link.peerId);
      const isSpec = !isActivePlayer;
      if (isSpec) {
        const mySlot = specIdx++;
        // Spectators & queued watchers receive 30Hz (native 1993 Model 1 motion rate), staggered round-robin!
        if (((seq + mySlot) & 1) !== 0) continue;
      }
      if (link.rtDc && link.rtDc.readyState === 'open') {
        const maxBuf = isSpec ? 8192 : 32768;
        if (link.rtDc.bufferedAmount > maxBuf) continue;
        dcTargets.push(link);
      } else if (link.useWsFallback) {
        // WS fallback: full 60Hz for Active Players (unless WS buffer congested), 15Hz for Spectators!
        if (isSpec) {
          if ((seq & 3) === 0) wsTargets.push(link);
        } else if (!this.ws || this.ws.bufferedAmount < 32768 || (seq & 1) === 0) {
          wsTargets.push(link);
        }
      }
    }

    if (dcTargets.length === 0 && wsTargets.length === 0) return;

    // Exclude timerSec/timerCentis (sent as tiny `ts`/`tc` integers!) so steady frames stay ~300 bytes
    // (single unfragmented UDP/SCTP datagram — critical when Host streams 60Hz to TWO remote active players!)
    const hudSig = `${hud.phase}|${hud.p1.hp}|${hud.p2.hp}|${hud.p1.trailHp}|${hud.p2.trailHp}|${hud.p1.wins}|${hud.p2.wins}|${hud.bannerTitle}|${hud.bannerSub}|${hud.calloutP1}|${hud.calloutP2}|${hud.p1.lastMove}|${hud.p2.lastMove}|${hud.isReplay ? 1 : 0}`;
    const includeHud = hudSig !== this.lastSentHudSig || seq - this.lastFullHudSeq >= 60;
    if (includeHud) {
      this.lastSentHudSig = hudSig;
      this.lastFullHudSeq = seq;
    }

    const pkt: NetFramePacket = {
      t: 'f',
      seq,
      p1: packNetFighter(frame.p1),
      p2: packNetFighter(frame.p2),
      ts: hud.timerSec,
      tc: hud.timerCentis,
      rn: frame.roundNumber ?? 1,
      f1r: p1FacingRight ? 1 : 0,
      w1: vsWinsP1,
      w2: vsWinsP2,
    };
    if (frame.cameraShake > 0.001) pkt.sh = r3(frame.cameraShake);
    if (frame.replayProgress && frame.replayProgress > 0) pkt.rp = r3(frame.replayProgress);
    if (frame.replayWinnerSlot !== undefined && frame.replayWinnerSlot !== -1) pkt.rw = frame.replayWinnerSlot;
    if (frame.introProgress !== undefined && frame.introProgress < 0.999) pkt.ip = r3(frame.introProgress);
    if (p1Streak > 0) pkt.s1 = p1Streak;
    if (p2Streak > 0) pkt.s2 = p2Streak;
    if (includeHud) pkt.hud = hud;

    if (dcTargets.length > 0) {
      const serialized = JSON.stringify(pkt);
      // Alternate TX order every tick so when 2 remote active players share the Host, neither is always second in TX queue!
      const reverseOrder = (seq & 1) === 1 && dcTargets.length > 1;
      for (let idx = 0; idx < dcTargets.length; idx++) {
        const target = dcTargets[reverseOrder ? dcTargets.length - 1 - idx : idx];
        try {
          target.rtDc!.send(serialized);
        } catch {
          // ignore transient drop
        }
      }
    }

    if (wsTargets.length > 0) {
      // Strictly target ONLY peers on WS fallback (`to: peerId`) so WebRTC peers NEVER receive duplicate WS frames!
      const reverseOrder = (seq & 1) === 1 && wsTargets.length > 1;
      for (let idx = 0; idx < wsTargets.length; idx++) {
        const target = wsTargets[reverseOrder ? wsTargets.length - 1 - idx : idx];
        this.sendWs({ type: 'relay_frame', to: target.peerId, payload: pkt });
      }
    }
  }

  /** Reliable control / SFX message (Host -> all or single peer, Guest -> Host) */
  public sendCtrl(msg: NetCtrlMessage, targetPeerId?: string): void {
    if (this.role === 'offline') return;
    const wrapped = JSON.stringify({ t: 'c', msg });
    if (this.role === 'host') {
      for (const link of this.peers.values()) {
        if (targetPeerId && link.peerId !== targetPeerId) continue;
        if (link.ctrlDc && link.ctrlDc.readyState === 'open') {
          try {
            link.ctrlDc.send(wrapped);
            continue;
          } catch {
            // fall through to targeted WS relay for THIS peer only
          }
        }
        // Strictly target `to: link.peerId` so peers with open DataChannels NEVER get duplicate SFX/ctrl!
        this.sendWs({ type: 'relay_ctrl', to: link.peerId, payload: msg });
      }
    } else {
      const host = this.peers.get('host');
      if (host?.ctrlDc && host.ctrlDc.readyState === 'open') {
        try {
          host.ctrlDc.send(wrapped);
          return;
        } catch {
          // fall through to WS
        }
      }
      this.sendWs({ type: 'relay_ctrl', payload: msg });
    }
  }
}
