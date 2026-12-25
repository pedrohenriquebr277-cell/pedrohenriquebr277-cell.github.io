import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: "http://localhost:4173" },
  // Testa a exportação estática de verdade: rode `npm run build` antes.
  webServer: { command: "npx serve out -l 4173 -L", url: "http://localhost:4173", reuseExistingServer: true },
  projects: [
    { name: "390px", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: "1440px", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
