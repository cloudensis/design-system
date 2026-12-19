import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./docs/index.tsx" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "cloudensis-design-system-docs",
    entrypoint,
    compatibilityDate: "2026-12-05",
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    domains: [
      "design-system.cloudensis.com",
      // Serves Previews on pr-<number>.preview.design-system.cloudensis.com.
      {
        hostname: "preview.design-system.cloudensis.com",
        production: false,
        previews: true,
      },
    ],
    workersDev: false,
    // Disables Version URLs, which also turns off workers.dev Preview URLs.
    previewUrls: false,
    env: {
      // Limits requests per client IP. The period can only be 10 or 60 seconds.
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1007",
        simple: { limit: 60, period: 60 },
      }),
    },
    observability: {
      enabled: true,
    },
  },
});
