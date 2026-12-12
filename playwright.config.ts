import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4391";

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  reporter: "list",
  use: { baseURL },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4391",
    url: baseURL + "/es/",
    reuseExistingServer: false,
  },
});
