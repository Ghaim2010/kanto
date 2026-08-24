// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  // Deployment target: Vercel (replaces NITRO_PRESET=netlify from netlify.toml).
  // Emits the Vercel Build Output API under .vercel/output/, which Vercel
  // picks up automatically on git deployments.
  // NOTE: inside the Lovable sandbox the wrapper still forces cloudflare-module,
  // so Lovable previews/publishes are unaffected.
  nitro: {
    preset: "vercel",
  },
});
