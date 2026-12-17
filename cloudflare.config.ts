import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "oyoma-general-stores",
    compatibilityDate: "2026-12-17",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
} satisfies CloudflareConfig;
