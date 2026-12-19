import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    cloudflareTest({
      config: true,
      main: "./docs/index.tsx",
      remoteBindings: false,
    }),
  ],
  /* tests は Playwright で実行する。 */
  test: { include: ["docs/**/*.test.{ts,tsx}"], css: true },
});
