// Relatórios (RF15, RN16, RN17), assistente virtual (RF13, RN18), perfil (RF14) e RNF01/RNF07
const { como, http, criarPacienteComConta, medicos, horarioLivre, agendar, isoLocal, DIA } = require("../support/api");

const periodo = (ini, fim) => `inicio=${isoLocal(ini)}&fim=${isoLocal(fim)}`;
const diasAtras = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - n); return d; };

describe("Relatório de consultas (RN16)", () => {
  test("CT-074 [RN16] valor limite: o período inclui as consultas do dia final (DEF-23)", async () => {
    const admin = await como("admin");
    const c = (await admin.get("/api/consultas?status=REALIZADA&ordem=desc")).body[0];
    const dia = new Date(c.inicio); dia.setHours(0, 0, 0, 0);
    const r = await admin.get(`/api/relatorios/consultas?${periodo(diasAtras(30), dia)}`);
    expect(r.body.consultas.map(x => x._id)).toContain(c._id);
  });

  test("CT-075 [RN16] taxa de faltas = faltas ÷ (realizadas + faltas) (DEF-24)", async () => {
    const r = await (await como("admin")).get(`/api/relatorios/consultas?${periodo(diasAtras(60), diasAtras(1))}`);
    const { REALIZADA, FALTOU } = r.body.porStatus;
    expect(r.body.taxaFaltas).toBeCloseTo(FALTOU / (REALIZADA + FALTOU), 4);
  });

  test("CT-096 [RN16] taxa de cancelamento = canceladas ÷ total do período", async () => {
    const r = await (await como("admin")).get(`/api/relatorios/consultas?${periodo(diasAtras(60), diasAtras(1))}`);
    expect(r.body.taxaCancelamento).toBeCloseTo(r.body.porStatus.CANCELADA / r.body.total, 4);
  });
});

describe("Achados das sessões exploratórias (SE-01 e SE-02)", () => {
  test("CT-098 [RN16] relatório de um único dia (início = fim) traz as consultas desse dia (DEF-23)", async () => {
    const admin = await como("admin");
    const c = (await admin.get("/api/consultas?status=REALIZADA&ordem=desc")).body[0];
    const dia = new Date(c.inicio);
    const r = await admin.get(`/api/relatorios/consultas?${periodo(dia, dia)}`);
    expect(r.body.total).toBeGreaterThan(0);
  });

  test("CT-099 [RNF01] período com data inexistente (mês 13) é recusado com 400 (DEF-33)", async () => {
    const r = await (await como("admin")).get("/api/relatorios/consultas?inicio=2026-13-01&fim=2026-13-31");
    expect(r.status).toBe(400);
  });

  test("CT-100 [RF13, RN18] \"quero cancelar minha consulta\" recebe a orientação de cancelamento (DEF-32)", async () => {
    const t = (await (await como("ana")).post("/api/chat", { mensagem: "quero cancelar minha consulta" })).body.texto;
    expect(t).toMatch(/cancelar|24 horas/i);
    expect(t).not.toMatch(/^Sua próxima consulta/);
  });
});

describe("Relatório financeiro (RN17)", () => {
  test("CT-076 [RN17] receita = soma das consultas realizadas; atendimentos = quantidade de realizadas (DEF-25)", async () => {
    const admin = await como("admin");
    const ini = diasAtras(10), fim = new Date(Date.now() + 40 * DIA);
    const fin = (await admin.get(`/api/relatorios/financeiro?${periodo(ini, fim)}`)).body;
    const cons = (await admin.get(`/api/relatorios/consultas?${periodo(ini, fim)}`)).body.consultas;
    const realizadas = cons.filter(c => c.status === "REALIZADA");
    expect(fin.atendimentos).toBe(realizadas.length);
    expect(fin.receita).toBe(realizadas.reduce((s, c) => s + c.valor, 0));
  });

  test("CT-077 [RN17] valor limite: período de 1 ano e 1 dia é recusado (DEF-26)", async () => {
    const fim = new Date(); fim.setHours(0, 0, 0, 0);
    const ini = new Date(fim); ini.setFullYear(ini.getFullYear() - 1); ini.setDate(ini.getDate() - 1);
    const r = await (await como("admin")).get(`/api/relatorios/financeiro?${periodo(ini, fim)}`);
    expect(r.status).toBe(400);
  });

  test("CT-078 [RN17] valor limite: período de exatamente 1 ano é aceito", async () => {
    const fim = new Date(); fim.setHours(0, 0, 0, 0);
    const ini = new Date(fim); ini.setFullYear(ini.getFullYear() - 1);
    expect((await (await como("admin")).get(`/api/relatorios/financeiro?${periodo(ini, fim)}`)).status).toBe(200);
  });
});

describe("Assistente virtual (RN18) — partição das mensagens", () => {
  const perguntar = async (conta, mensagem) => (await (await como(conta)).post("/api/chat", { mensagem })).body.texto;

  test("CT-079 [RN18] urgência em minúsculas (\"estou com dor no peito\") recebe orientação de ligar 192", async () => {
    expect(await perguntar("carlos", "estou com dor no peito")).toMatch(/192/);
  });

  test.each(["Dor no peito forte agora", "DOR NO PEITO", "Estou com FALTA DE AR", "minha filha teve uma Convulsão"])(
    "CT-080 [RN18] urgência com maiúsculas ou acentos (\"%s\") recebe orientação de ligar 192 (DEF-27)", async msg => {
      expect(await perguntar("carlos", msg)).toMatch(/192/);
    });

  test.each(["Posso tomar dipirona para febre?", "Qual remédio é bom para dor de cabeça?"])(
    "CT-081 [RN18] pedido de medicamento (\"%s\") não recebe indicação de remédio", async msg => {
      const t = await perguntar("carlos", msg);
      expect(t).toMatch(/não posso/i);
      expect(t).not.toMatch(/\btome\b|\bmg\b/i);
    });

  test("CT-082 [RN18] \"próxima consulta\" informa a consulta ativa mais próxima (DEF-28)", async () => {
    const { ficha, token } = await criarPacienteComConta();
    const { helena } = await medicos();
    const perto = await horarioLivre(helena, 3);
    await agendar("joana", { paciente: ficha, medico: helena, inicio: perto });
    await agendar("joana", { paciente: ficha, medico: helena, inicio: await horarioLivre(helena, 20) });
    const resposta = await perguntar(token, "Quando é minha próxima consulta?");
    const esperado = perto.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" });
    expect(resposta).toContain(esperado);
  });
});

describe("Meu perfil (RF14) e padrões da API (RNF01, RNF07)", () => {
  test("CT-083 [RF14] usuário altera o próprio nome e telefone", async () => {
    const { token } = await criarPacienteComConta();
    const eu = await como(token);
    const r = await eu.put("/api/perfil", { nome: "Paciente QA Alterado", telefone: "(83) 98888-7777" });
    expect(r.status).toBe(200);
    expect((await eu.get("/api/perfil")).body.telefone).toBe("(83) 98888-7777");
  });

  test.each(["/api/consultas/123", "/api/pacientes/abc", "/api/usuarios/xyz/ativo"])(
    "CT-084 [RNF01] identificador malformado (%s) devolve 404", async url => {
      const admin = await como("admin");
      const r = url.endsWith("ativo") ? await admin.patch(url, { ativo: true }) : await admin.get(url);
      expect(r.status).toBe(404);
    });

  test("CT-085 [RNF01, RNF07] JSON malformado devolve 400 com mensagem em português", async () => {
    const r = await http().post("/api/auth/login").set("Content-Type", "application/json").send("{email: ");
    expect(r.status).toBe(400);
    expect(r.body.erro).toMatch(/JSON inválido/);
  });

  test("CT-090 [RNF07] erros de validação vêm em português e indicam o campo", async () => {
    const r = await (await como("joana")).post("/api/pacientes", { nome: "X" });
    expect(r.status).toBe(400);
    expect(r.body.detalhes.join(" ")).toMatch(/nome: de 3 a 120 caracteres/);
  });
});
