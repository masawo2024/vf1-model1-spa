# VF1 Model 1 — Cloudflare Workers 対戦シグナリング＆リレーサーバー

同一 Wi-Fi / インターネット対戦・観戦機能用の Cloudflare Workers + Durable Objects（無料プラン対応）です。

## デプロイ手順（初回 2〜3 分）

```bash
cd worker
npm install
npx wrangler login
npx wrangler deploy
```

デプロイ完了後に表示される URL（例：`https://vf1-versus-relay.あなたのサブドメイン.workers.dev`）を、VF1 アプリの **「2P 対戦 / オンライン」→「サーバー URL」** に貼り付けるだけで、同一 Wi-Fi・インターネット対戦・観戦が利用できます。

## （任意）携帯回線など厳しい NAT 越え用 TURN の有効化

Cloudflare ダッシュボードの **Realtime → TURN** で TURN アプリを作成した場合、以下の 2 コマンドで秘密鍵を登録すると自動で有効化されます（月 1TB まで無料）：

```bash
npx wrangler secret put TURN_KEY_ID
npx wrangler secret put TURN_API_TOKEN
```
