// RNF04: telas de login, agendar consulta, notificações e assistente virtual em WCAG 2.1 AA (axe-core)
const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
const { PaginaLogin } = require("../e2e/paginas");
const { CONTAS } = require("../support/api");

async function auditar(page, nome, testInfo) {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  const resumo = r.violations.map(v => ({ regra: v.id, impacto: v.impact, ocorrencias: v.nodes.length, alvos: v.nodes.slice(0, 3).map(n => n.target.join(" ")) }));
  require("fs").mkdirSync("relatorios/axe", { recursive: true });
  require("fs").writeFileSync(`relatorios/axe/${nome}.json`, JSON.stringify({ url: page.url(), violacoes: resumo, regrasVerificadas: r.passes.length }, null, 2));
  await testInfo.attach(`axe-${nome}.json`, { body: JSON.stringify(resumo, null, 2), contentType: "application/json" });
  return resumo;
}

test("CT-087a [RNF04] tela de login sem violações WCAG 2.1 AA", async ({ page }, testInfo) => {
  await page.goto("/login");
  expect(await auditar(page, "login", testInfo)).toEqual([]);
});

test("CT-087b [RNF04] tela Agendar consulta sem violações WCAG 2.1 AA (DEF-29)", async ({ page }, testInfo) => {
  await new PaginaLogin(page).entrar(...CONTAS.carlos);
  await page.goto("/consultas/nova");
  await expect(page.getByRole("heading", { name: "Agendar consulta" })).toBeVisible();
  expect(await auditar(page, "agendar", testInfo)).toEqual([]);
});

test("CT-087c [RNF04] tela Notificações sem violações WCAG 2.1 AA", async ({ page }, testInfo) => {
  await new PaginaLogin(page).entrar(...CONTAS.ana);
  await page.goto("/notificacoes");
  await expect(page.getByRole("heading", { name: /Notificações/ })).toBeVisible();
  expect(await auditar(page, "notificacoes", testInfo)).toEqual([]);
});

test("CT-087d [RNF04] tela Assistente virtual sem violações WCAG 2.1 AA (DEF-29)", async ({ page }, testInfo) => {
  await new PaginaLogin(page).entrar(...CONTAS.carlos);
  await page.goto("/assistente");
  await expect(page.getByRole("heading", { name: /Assistente/ })).toBeVisible();
  expect(await auditar(page, "assistente", testInfo)).toEqual([]);
});

test("CT-088 [RNF04] login completo usando só o teclado", async ({ page }) => {
  await page.goto("/login");
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("E-mail")).toBeFocused();
  await page.keyboard.type(CONTAS.carlos[0]);
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Senha")).toBeFocused();
  await page.keyboard.type(CONTAS.carlos[1]);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Sair" })).toBeVisible();
});

test("CT-087e [RNF04] sino de notificações tem nome acessível mesmo sem notificações não lidas (DEF-29)", async ({ page }, testInfo) => {
  const { criarPacienteComConta } = require("../support/api");
  const { email, senha } = await criarPacienteComConta();
  await new PaginaLogin(page).entrar(email, senha);
  await page.goto("/notificacoes");
  await expect(page.getByRole("heading", { name: /Notificações/ })).toBeVisible();
  await testInfo.attach("cabecalho-aria.txt", { body: await page.locator("header.topo").ariaSnapshot(), contentType: "text/plain" });
  expect(await auditar(page, "notificacoes-sem-nao-lidas", testInfo)).toEqual([]);
});
