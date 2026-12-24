import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "cloudensis-design-system-docs",
    entrypoint,
    compatibilityDate: "2026-12-10",
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    domains: [
      "design-system.cloudensis.com",
      // Preview は pr-<number>.preview.design-system.cloudensis.com で公開する。
      {
        hostname: "preview.design-system.cloudensis.com",
        production: false,
        previews: true,
      },
    ],
    workersDev: false,
    previewUrls: false,
    env: {
      // namespace は、同じアカウントのほかの Worker と重複させない。period は 10 か 60 のみ。
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1008",
        simple: { limit: 60, period: 60 },
      }),
    },
    observability: {
      enabled: true,
    },
  },
});
