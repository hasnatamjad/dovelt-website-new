# Dovelt Service Hub

Marketing site for Dovelt, built with TanStack Start (React 19, Vite, Tailwind CSS 4).

## Development

```sh
pnpm install
pnpm dev      # http://localhost:8080
pnpm test
pnpm lint
```

## Production build

```sh
pnpm build
```

The build uses [Nitro](https://nitro.build), which auto-detects common hosts (Vercel, Netlify,
Cloudflare, ...) and otherwise produces a Node server in `.output/`. Run it with
`node .output/server/index.mjs`. To target a specific host, set `NITRO_PRESET` at build time
or pass `preset` to `nitro()` in `vite.config.ts`.

See `AGENTS.md` for project conventions and `docs/north-star.md` for the product goal.
