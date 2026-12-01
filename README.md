# PR-16 Prompt Rhythm

| | |
|---|---|
| **Status** | Live (proof of concept) |
| **Live** | https://pr-16.parrotlife.nl |
| **Hosting** | Cloudflare Worker `pr-16`: static assets in `public/` + `src/index.js` for `/api/beat` (Workers AI) |
| **Deploy** | Automatic on push to `main` (Workers Builds: `npm run build`, then `npx wrangler deploy`) |
| **Hub** | https://parrotlife.nl |

A drum machine with 808 and 909 style sounds. You type the beat you want and Workers AI programs it. It runs as a single Cloudflare Worker at **https://pr-16.parrotlife.nl**.

```
public/index.html   the app (sequencer, sounds, UI); served as static assets
src/index.js        Worker: POST /api/beat → Workers AI → validated pattern JSON
wrangler.toml       bindings (AI, rate limit, assets) + custom domain
```

## Deploy

Every push to `main` deploys automatically through Cloudflare Workers Builds (the repo is connected in the Cloudflare dashboard under Workers & Pages → pr-16 → Settings → Build). The build runs `npx wrangler deploy`, which first copies the self-hosted fonts into `public/fonts` (`[build]` in `wrangler.toml`).

To deploy by hand instead (Node 18+, and parrotlife.nl must be an active zone in the account):

```bash
npm install
npx wrangler login
npx wrangler deploy
```

`deploy` creates the custom domain and its certificate. If you get a DNS conflict, delete any existing `pr-16` CNAME record for parrotlife.nl and deploy again.

## Develop

```bash
npm run dev    # wrangler dev --remote (Workers AI only runs remotely)
npm run logs   # live logs from production
```

## Settings

- **Model**: `MODEL` in `wrangler.toml` (default `@cf/zai-org/glm-4.7-flash`, which is on the free plan).
- **Rate limit**: 6 AI requests per visitor per minute (`[[ratelimits]]`).
- **Free budget**: Workers AI gives 10,000 Neurons per day, which resets at 00:00 UTC. Once it's used up, the API returns `{"error":"quota"}` and the app falls back to its built-in presets and simple add/remove requests. Nothing is billed on the Workers Free plan.

## Security notes

- The browser never sends a prompt directly to the model. The Worker builds the prompt from a short user request (max 300 characters) and a sanitized pattern, and only returns a validated drum pattern. That keeps it from working as an open LLM proxy.
- Requests with an `Origin` header from another site get a 403.
