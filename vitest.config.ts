import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [cloudflareTest({ config: true })],
  // tests/ は Playwright で実行する。
  test: { include: ["app/**/*.test.{ts,tsx}"] },
});
