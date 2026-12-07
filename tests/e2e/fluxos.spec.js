// Fluxos ponta a ponta obrigatórios (seção 4.4): um por perfil + exportação de relatório
const { test, expect } = require("@playwright/test");
const { PaginaLogin, PaginaNovaConsulta, PaginaConsulta, PaginaUsuarios, PaginaRelatorios } = require("./paginas");
const { CONTAS, criarPaciente, criarPacienteComConta, medicos, horarioLivre, horarioLivreEntre, agendar, como, isoLocal, sufixo, MIN, HORA } = require("../support/api");
const { extrairTexto } = require("../support/pdf");
const fs = require("fs");

const hhmm = d => new Date(d).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
const dataSP = d => new Date(d).toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });

test("CT-092 [RF06, RF07, RN12] paciente agenda pelo portal e cancela a própria consulta", async ({ page }) => {
  const { email, senha } = await criarPacienteComConta();
  const { helena } = await medicos();
  const inicio = await horarioLivre(helena, 4);
  await new PaginaLogin(page).entrar(email, senha);
  const nova = new PaginaNovaConsulta(page);
  await nova.abrir();
  await nova.escolherMedico("Helena");
  await nova.escolherData(dataSP(inicio));
  await nova.escolherHorario(hhmm(inicio));
  await nova.confirmar();
  const consulta = new PaginaConsulta(page);
  await expect(consulta.status()).toContainText("Agendada");
  await consulta.cancelar("Não poderei comparecer");
  await expect(consulta.status()).toContainText("Cancelada");
});

test("CT-093 [RF05, RF07] recepção agenda para um paciente e confirma a consulta", async ({ page }) => {
  const paciente = await criarPaciente();
  const { marina } = await medicos();
  const inicio = await horarioLivre(marina, 3);
  await new PaginaLogin(page).entrar(...CONTAS.joana);
  const nova = new PaginaNovaConsulta(page);
  await nova.abrir();
  await nova.escolherPaciente(paciente.nome);
  await nova.escolherMedico("Marina");
  await nova.escolherData(dataSP(inicio));
  await nova.escolherHorario(hhmm(inicio));
  await nova.confirmar();
  const consulta = new PaginaConsulta(page);
  await consulta.confirmar();
  await expect(consulta.status()).toContainText("Confirmada");
});

test("CT-094 [RF08, RF09, RN13, RN14] médico atende, registra o prontuário e emite a receita", async ({ page }) => {
  const alvo = await horarioLivreEntre(5 * MIN, 12 * HORA);
  test.skip(!alvo || new Date(alvo.inicio).toDateString() !== new Date().toDateString(), "BLOQUEADO: sem horário livre hoje para iniciar o atendimento");
  const c = (await agendar("joana", { paciente: await criarPaciente(), medico: alvo.medico, inicio: alvo.inicio })).body;
  await (await como("joana")).patch(`/api/consultas/${c._id}/confirmar`);
  const credenciais = CONTAS[alvo.conta] || [alvo.medico.email, "Medico@2026"];
  await new PaginaLogin(page).entrar(...credenciais);
  const consulta = new PaginaConsulta(page);
  await consulta.abrir(c._id);
  await consulta.iniciarAtendimento();
  await consulta.registrarProntuario({ queixa: "Dor de garganta", diagnostico: "Faringite viral", atestado: 2, medicamento: "Ibuprofeno 400 mg", posologia: "1 comprimido de 8/8 h por 3 dias" });
  await consulta.finalizar();
  await expect(consulta.status()).toContainText("Realizada");
  const download = await consulta.baixarReceita();
  const texto = extrairTexto(fs.readFileSync(await download.path()));
  expect(texto).toContain("Ibuprofeno 400 mg");
  expect(texto).toContain(alvo.medico.crm);
});

test("CT-095 [RF02, RN01] administrador cria uma conta de secretária e ela consegue entrar", async ({ page, browser }) => {
  const email = `qa.e2e.${sufixo()}@teste.dev`;
  await new PaginaLogin(page).entrar(...CONTAS.admin);
  await new PaginaUsuarios(page).novaConta({ perfil: "Secretária(o)", nome: "Secretária E2E", email, senha: "Teste@2026" });
  await expect(page.getByRole("cell", { name: email })).toBeVisible();
  const outra = await browser.newPage();
  await new PaginaLogin(outra).entrar(email, "Teste@2026");
  await outra.close();
});

test("CT-097 [RF15, RN17] administrador exporta o relatório financeiro em PDF com os mesmos números da tela", async ({ page }) => {
  await new PaginaLogin(page).entrar(...CONTAS.admin);
  const rel = new PaginaRelatorios(page);
  await rel.abrir();
  await page.getByRole("tab", { name: "Financeiro" }).click();
  const fim = new Date(); const ini = new Date(fim.getTime() - 30 * 864e5);
  await rel.periodo(isoLocal(ini), isoLocal(fim));
  const receitaTela = (await page.locator(".indicador", { hasText: "Receita" }).locator("strong").textContent()).trim();
  const download = await rel.exportarPdf();
  const texto = extrairTexto(fs.readFileSync(await download.path()));
  expect(texto).toContain("Relatório financeiro");
  expect(texto.replace(/\s/g, "")).toContain(receitaTela.replace(/\s/g, ""));
});
