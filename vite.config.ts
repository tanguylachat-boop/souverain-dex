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

/**
 * True when the server can really send mail. Without a key, the diagnostic
 * form would end on an error after seven fields, so it is replaced at build
 * time by the calendar, the phone and the e-mail address. Only this boolean
 * reaches the bundle. Setting RESEND_API_KEY and redeploying brings it back.
 */
const mailReady = Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);

export default defineConfig({
  // The stylesheet (13 KB compressed) travels inside the page: the first text
  // shows one network round trip earlier on a phone.
  tanstackStart: { server: { build: { inlineCss: true } } },
  vite: {
    // On a click, Vite would request the files of the next page through
    // <link rel="modulepreload">. Safari never retries a preload that failed, not
    // even after a reload: one network cut froze the tab. The preloads of the
    // first load are written by the server and stay.
    build: { modulePreload: false },
    define: {
      __VISUELS__: JSON.stringify(deliveredVisuals()),
      __ENVOI_PRET__: JSON.stringify(mailReady),
    },
  },
});
