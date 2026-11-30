// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { readdirSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/**
 * The visuals present in public/visuels at build time. A visual whose file
 * is missing is drawn as an ink block of the same ratio (redesign brief,
 * section 4), so the list is read once here and baked into both bundles.
 */
function deliveredVisuals(): string[] {
  try {
    return readdirSync("public/visuels").filter((file) => file.endsWith(".webp"));
  } catch (error) {
    // No folder yet: every visual is still to be delivered.
    console.info("public/visuels not found, every visual is drawn as a placeholder.", error);
    return [];
  }
}

export default defineConfig({
  vite: {
    define: {
      __VISUELS__: JSON.stringify(deliveredVisuals()),
    },
  },
});
