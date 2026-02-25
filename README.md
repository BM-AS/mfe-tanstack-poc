# Vercel Microfrontends POC: TanStack Start + Next.js

> **BLO-175** — Validate TanStack Start (Vite-based) works as a child microfrontend alongside Next.js on Vercel's microfrontends infrastructure.

## Architecture

```
┌─────────────────────────────────────────────┐
│            Vercel Microfrontends            │
│                                             │
│  ┌──────────────┐    ┌───────────────────┐  │
│  │  web (Next.js)│    │ tanstack-app      │  │
│  │  Default app  │    │ (TanStack Start)  │  │
│  │  Routes: /*   │    │ Routes: /app/*    │  │
│  └──────────────┘    └───────────────────┘  │
│                                             │
│  microfrontends.json (in web app)           │
└─────────────────────────────────────────────┘
```

- **Monorepo:** Turborepo + bun workspaces
- **App A (default):** Next.js 15 — manages `microfrontends.json`, catches all unmatched routes
- **App B (child):** TanStack Start (`@tanstack/react-start` v1.163+) — mounted on `/app/*`

## Key Findings

### ✅ What Works

1. **`@vercel/microfrontends/experimental/vite` plugin** works with the new TanStack Start (`@tanstack/react-start` v1.163+, Vite-native, no vinxi).
   - Asset prefix (`vc-ap-XXXXXX`) is automatically injected into client and server bundles.
   - Both client and SSR builds complete successfully.

2. **Microfrontends proxy** auto-starts via Turborepo (`turbo dev`), correctly routing `/app/*` to the TanStack Start dev server and everything else to the Next.js fallback.

3. **`microfrontends.json`** schema v2 works with both Next.js (`withMicrofrontends`) and the Vite plugin.

4. **SSR** — TanStack Start routes render server-side correctly with the microfrontends asset prefix.

5. **Hard navigation** between Next.js (`/`) and TanStack Start (`/app`) works as expected — each framework independently handles its own routes.

### ⚠️ Critical: Use `@tanstack/react-start`, NOT `@tanstack/start`

The old `@tanstack/start` package (vinxi-based, max v1.120.20) has **severe version fragmentation** in its transitive dependencies:

- `@tanstack/start-config@1.120.20` expects `CONSTANTS` from `@tanstack/router-generator`
- But `@tanstack/router-generator@1.131+` removed that export
- `@tanstack/start-plugin-core` is at a different version than `start-config`
- No combination of overrides/pinning resolves all conflicts

**The fix:** Use the new Vite-native `@tanstack/react-start` (v1.163+) which:
- Uses plain `vite.config.ts` instead of `app.config.ts` + vinxi
- Has `@tanstack/react-start/plugin/vite` for the Vite plugin
- All `@tanstack/*` packages are version-aligned at 1.163.x

### ⚠️ `basepath` Behavior

TanStack Router's `basepath: "/app"` works, but all internal links must be relative to the basepath. The microfrontends infrastructure handles routing at the network level — it doesn't rewrite paths.

### 📝 microfrontends.json Schema (v2)

The v2 schema requires:
- `development.fallback` on the default app (URL to fall back to)
- `routing[].paths` (array), not `routing[].path` (string)
- Each app needs a `development` block for local proxy

## Setup

### Prerequisites
- Node.js 20+
- bun (for package management)
- Vercel account with microfrontends enabled

### Install & Build

```bash
bun install
turbo build
```

### Local Development

```bash
turbo dev
```

The microfrontends proxy starts automatically at `http://localhost:3024` (port may vary). Visit it to see both apps working together.

### Deploy to Vercel

1. Create two Vercel projects: `web` and `tanstack-app`
2. Create a microfrontends group in Vercel Settings
3. Add both projects to the group, with `web` as default
4. Push to main — both deploy independently

## File Structure

```
├── apps/
│   ├── web/                    # Next.js (default app)
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── microfrontends.json # Routing config
│   │   └── next.config.ts      # withMicrofrontends wrapper
│   └── tanstack-app/           # TanStack Start (child MFE)
│       ├── src/
│       │   ├── routes/
│       │   │   ├── __root.tsx
│       │   │   └── index.tsx
│       │   └── router.tsx
│       └── vite.config.ts      # microfrontends() + tanstackStart()
├── turbo.json
└── package.json
```

## Conclusion

**TanStack Start works as a Vercel microfrontend**, but only with the newer `@tanstack/react-start` (Vite-native) package. The legacy `@tanstack/start` (vinxi-based) has broken dependency resolution that makes it unusable.

The `@vercel/microfrontends/experimental/vite` plugin integrates cleanly with `@tanstack/react-start/plugin/vite` — asset prefixing, SSR, and local dev proxy all function correctly.

**Recommendation:** Proceed with `@tanstack/react-start` for our microfrontends architecture. The Vite plugin is still marked "experimental" but functionally works.
