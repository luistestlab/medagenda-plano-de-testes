// Playwright: fluxos E2E (Page Objects), acessibilidade (axe) e compatibilidade (RNF05)
const { defineConfig, devices } = require("@playwright/test");

const BASE_URL = process.env.BASE_URL || "http://localhost:8080";
// Localmente é possível usar o Chrome instalado: CANAL=chrome
const canal = process.env.CANAL ? { channel: process.env.CANAL } : {};

module.exports = defineConfig({
  timeout: 60000,
  expect: { timeout: 10000 },
  workers: 1,
  retries: 0,
  reporter: [["list"], ["html", { outputFolder: "relatorios/playwright", open: "never" }], ["junit", { outputFile: "relatorios/e2e-junit.xml" }]],
  use: {
    baseURL: BASE_URL,
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
    screenshot: "on",
    trace: "retain-on-failure",
    acceptDownloads: true,
  },
  projects: [
    { name: "e2e", testDir: "./e2e", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 }, ...canal } },
    { name: "a11y", testDir: "./a11y", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 }, ...canal } },
    { name: "compat-chrome-390", testDir: "./compat", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 }, ...canal } },
    { name: "compat-firefox-1280", testDir: "./compat", use: { ...devices["Desktop Firefox"], viewport: { width: 1280, height: 800 } } },
    { name: "compat-firefox-390", testDir: "./compat", use: { ...devices["Desktop Firefox"], viewport: { width: 390, height: 844 } } },
  ],
});
