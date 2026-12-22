# event-editor (Bento Box)

## Claude model

- The model is named once, in `packages/web/lib/model.ts`. Import `DEFAULT_MODEL` from there and never write a model ID anywhere else.
- Keep it on the newest Opus. `~/model-watch` checks weekly and pings Caleb on Telegram while it's behind. If you're working in here and know of a newer one, say so.
- Before switching, read that model's migration guide (`/claude-api migrate`): settings that worked on the last model can be a 400 on the next. After switching, make one live call per function in `lib/anthropic.ts` and `lib/workflow/plan.ts`, because the unit tests mock the API.
- Pushing to main doesn't ship it. The self-hosted server needs a rebuild and restart, and desktop users need a new `v*` tag.

## Hosted server data

- The server's database, uploads, thumbs and QR codes live in `~/Library/Application Support/bento-server/`, set in `scripts/server-data-env.sh`. `data/` and `packages/web/data/` are dev copies.
- Never point it back inside `.next/`: each build replaced the live data with the dev copy (found 23 Dec 2026).
- Deploy with `scripts/deploy-tunnel-server.sh`.
