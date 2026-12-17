import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/visual",
  use: { baseURL: "http://localhost:3100", viewport: { width: 1440, height: 960 } },
  webServer: { command: "npm run start -- -p 3100", url: "http://localhost:3100", reuseExistingServer: false },
});
