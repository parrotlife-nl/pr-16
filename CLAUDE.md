# CLAUDE.md — pr-16

- App: `public/index.html` (sequencer, Web Audio synthesis, 808/909 skins, knob strips). Worker: `src/index.js` (`POST /api/beat` → Workers AI → validated pattern). Config: `wrangler.toml`.
- Deploy is automatic on push to `main` (Workers Builds runs `npm run build`, then `npx wrangler deploy`). Never deploy by hand.
- Fonts are self-hosted: `scripts/fonts.mjs` copies them from npm into `public/fonts` at build time (git-ignored). No Google Fonts or other third-party requests from the page.
- The AI model is `MODEL` in `wrangler.toml`; it must be on the Workers Free plan. The Worker builds the prompt itself and only returns a validated pattern, so it can't be used as an open LLM proxy. Keep it that way.
- Each machine only has its own instruments and controls (`KITS` / `CTRL` in the page, `KITS` / `PARAMS` in the Worker). Keep page and Worker in sync.
- Layout changes: test in a preview first, push only after the owner approves.
- After creating, deploying or moving this project: update `projects.json` in the hub repo (and `vault-notes.json`) and the Obsidian note `Projects/pr-16.md`.
- Commit with the GitHub noreply address, never a parrotlife.nl alias.
