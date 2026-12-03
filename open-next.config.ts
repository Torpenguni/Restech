import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Default config: pages using `revalidate` are re-rendered on demand.
// When traffic grows, add R2 incremental cache (see OpenNext Cloudflare docs → Caching).
export default defineCloudflareConfig({});
