// RNF05: interface em Chrome e Firefox, com 1280 px e 390 px de largura
const { test, expect } = require("@playwright/test");
const { PaginaLogin } = require("../e2e/paginas");
const { CONTAS } = require("../support/api");

test("CT-089 [RNF05] login e tela de agendamento funcionam sem rolagem horizontal", async ({ page }, testInfo) => {
  await new PaginaLogin(page).entrar(...CONTAS.carlos);
  await page.goto("/consultas/nova");
  await expect(page.getByRole("heading", { name: "Agendar consulta" })).toBeVisible();
  await expect(page.getByLabel("Médico")).toBeVisible();
  const larguras = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, janela: window.innerWidth }));
  await testInfo.attach("larguras.json", { body: JSON.stringify(larguras), contentType: "application/json" });
  expect(larguras.doc).toBeLessThanOrEqual(larguras.janela);
});
