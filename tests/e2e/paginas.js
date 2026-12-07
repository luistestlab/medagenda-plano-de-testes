// Page Objects da interface do MedAgenda
const { expect } = require("@playwright/test");

class PaginaLogin {
  constructor(page) { this.page = page; }
  async abrir() { await this.page.goto("/login"); }
  async entrar(email, senha) {
    await this.abrir();
    await this.page.getByLabel("E-mail").fill(email);
    await this.page.getByLabel("Senha").fill(senha);
    await this.page.getByRole("button", { name: "Entrar" }).click();
    await expect(this.page.getByRole("button", { name: "Sair" })).toBeVisible();
  }
}

class PaginaNovaConsulta {
  constructor(page) { this.page = page; }
  async abrir() {
    await this.page.getByRole("navigation", { name: "Menu principal" }).getByRole("link", { name: "Agendar consulta" }).click();
    await expect(this.page.getByRole("heading", { name: "Agendar consulta" })).toBeVisible();
  }
  async escolherPaciente(nome) {
    await this.page.getByLabel("Buscar paciente (nome ou CPF)").fill(nome);
    const opcao = this.page.getByLabel("Paciente", { exact: true }).locator("option", { hasText: nome });
    await expect(opcao).toHaveCount(1);
    await this.page.getByLabel("Paciente", { exact: true }).selectOption({ label: await opcao.textContent() });
  }
  async escolherMedico(nomeParcial) {
    const opcao = this.page.getByLabel("Médico").locator("option", { hasText: nomeParcial });
    await this.page.getByLabel("Médico").selectOption({ label: await opcao.textContent() });
  }
  async escolherData(iso) { await this.page.getByLabel("Data").fill(iso); }
  async escolherHorario(hhmm) {
    await this.page.getByRole("group", { name: "Horários livres" }).getByRole("button", { name: hhmm, exact: true }).click();
  }
  async confirmar() {
    await this.page.getByRole("button", { name: "Confirmar agendamento" }).click();
    await expect(this.page.getByText("Consulta agendada com sucesso.")).toBeVisible();
  }
}

class PaginaConsulta {
  constructor(page) { this.page = page; }
  async abrir(id) { await this.page.goto(`/consultas/${id}`); }
  status() { return this.page.locator("p.sub").first(); }
  async confirmar() {
    await this.page.getByRole("button", { name: "Confirmar", exact: true }).click();
    await expect(this.page.getByText("Consulta confirmada.")).toBeVisible();
  }
  async cancelar(motivo) {
    await this.page.getByRole("button", { name: "Cancelar consulta" }).click();
    await this.page.getByLabel("Motivo do cancelamento").fill(motivo);
    await this.page.getByRole("button", { name: "Confirmar cancelamento" }).click();
    await expect(this.page.getByText("Consulta cancelada.")).toBeVisible();
  }
  async iniciarAtendimento() {
    await this.page.getByRole("button", { name: "Iniciar atendimento" }).click();
    await expect(this.page.getByText("Atendimento iniciado.")).toBeVisible();
  }
  async registrarProntuario({ queixa, diagnostico, atestado, medicamento, posologia }) {
    await this.page.getByLabel("Queixa principal").fill(queixa);
    await this.page.getByLabel("Diagnóstico").fill(diagnostico);
    await this.page.getByLabel("Dias de atestado").fill(String(atestado));
    await this.page.getByRole("button", { name: "+ Medicamento" }).click();
    await this.page.getByLabel("Medicamento 1").fill(medicamento);
    await this.page.getByLabel("Posologia 1").fill(posologia);
    await this.page.getByRole("button", { name: "Salvar prontuário" }).click();
  }
  async finalizar() {
    await this.page.getByRole("button", { name: "Finalizar atendimento" }).click();
    await expect(this.page.getByText("Atendimento finalizado.")).toBeVisible();
  }
  async baixarReceita() {
    const [download] = await Promise.all([this.page.waitForEvent("download"), this.page.getByRole("button", { name: "Receita (PDF)" }).click()]);
    return download;
  }
}

class PaginaUsuarios {
  constructor(page) { this.page = page; }
  async novaConta({ perfil, nome, email, senha }) {
    await this.page.getByRole("navigation", { name: "Menu principal" }).getByRole("link", { name: "Usuários" }).click();
    await this.page.getByRole("link", { name: "+ Nova conta" }).click();
    await this.page.getByLabel("Perfil").selectOption({ label: perfil });
    await this.page.getByLabel("Nome").fill(nome);
    await this.page.getByLabel("E-mail (login)").fill(email);
    await this.page.getByLabel("Senha inicial").fill(senha);
    await this.page.getByRole("button", { name: "Criar conta" }).click();
    await expect(this.page).toHaveURL(/\/usuarios$/);
  }
}

class PaginaRelatorios {
  constructor(page) { this.page = page; }
  async abrir() {
    await this.page.getByRole("navigation", { name: "Menu principal" }).getByRole("link", { name: "Relatórios" }).click();
  }
  async periodo(inicio, fim) {
    await this.page.getByLabel("De").fill(inicio);
    await this.page.getByLabel("Até").fill(fim);
    await Promise.all([
      this.page.waitForResponse(r => r.url().includes("/api/relatorios/") && r.url().includes(`inicio=${inicio}`)),
      this.page.getByRole("button", { name: "Aplicar" }).click(),
    ]);
    await this.page.waitForTimeout(300);
  }
  async exportarPdf() {
    const [download] = await Promise.all([this.page.waitForEvent("download"), this.page.getByRole("button", { name: "Exportar PDF" }).click()]);
    return download;
  }
}

module.exports = { PaginaLogin, PaginaNovaConsulta, PaginaConsulta, PaginaUsuarios, PaginaRelatorios };
