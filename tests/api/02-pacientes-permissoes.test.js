// Fichas de pacientes (RF03, RN05) e matriz de permissões (3.1, RNF02)
const { como, gerarCpf, sufixo, criarPaciente, medicos, horarioLivre, agendar, isoLocal } = require("../support/api");

const ficha = extra => ({ nome: `QA Ficha ${sufixo()}`, cpf: gerarCpf(), dataNascimento: "1988-02-20", telefone: "(83) 99999-1234", ...extra });
const cadastrar = async extra => (await como("joana")).post("/api/pacientes", ficha(extra));

describe("Fichas de pacientes (RN05)", () => {
  test("CT-019 [RN05] valor limite: nome com 2 caracteres é recusado", async () => {
    expect((await cadastrar({ nome: "Jo" })).status).toBe(400);
  });
  test("CT-020 [RN05] valor limite: nome com 3 caracteres é aceito", async () => {
    expect((await cadastrar({ nome: "Ana" })).status).toBe(201);
  });
  test("CT-021 [RN05] valor limite: nome com 121 caracteres é recusado", async () => {
    expect((await cadastrar({ nome: "A".repeat(121) })).status).toBe(400);
  });
  test("CT-022 [RN05] partição: CPF com dígitos verificadores errados é recusado (DEF-04)", async () => {
    expect((await cadastrar({ cpf: "123.456.789-00" })).status).toBe(400);
  });
  test("CT-023 [RN05] CPF já cadastrado em outra ficha é recusado (DEF-05)", async () => {
    const cpf = gerarCpf();
    expect((await cadastrar({ cpf })).status).toBe(201);
    const r = await cadastrar({ cpf });
    expect([400, 409]).toContain(r.status);
  });
  test("CT-024 [RN05] valor limite: data de nascimento amanhã é recusada (DEF-06)", async () => {
    const amanha = new Date(); amanha.setDate(amanha.getDate() + 1);
    expect((await cadastrar({ dataNascimento: isoLocal(amanha) })).status).toBe(400);
  });
  test("CT-025 [RN05] valor limite: data de nascimento hoje é aceita", async () => {
    expect((await cadastrar({ dataNascimento: isoLocal(new Date()) })).status).toBe(201);
  });
  test("CT-026 [RF03] busca pelo nome encontra a ficha", async () => {
    const p = await criarPaciente();
    const r = await (await como("joana")).get(`/api/pacientes?busca=${encodeURIComponent(p.nome.slice(3))}`);
    expect(r.body.map(x => x._id)).toContain(p._id);
  });
  test.each([["só com dígitos", c => c.replace(/\D/g, "")], ["formatado", c => c]])(
    "CT-091 [RF03] busca pelo CPF completo (%s) encontra a ficha (DEF-31)", async (_, formato) => {
      const p = await criarPaciente();
      const r = await (await como("joana")).get(`/api/pacientes?busca=${encodeURIComponent(formato(p.cpf))}`);
      expect(r.body.map(x => x._id)).toContain(p._id);
    });
});

describe("Matriz de permissões (3.1) — tabela de decisão perfil × ação", () => {
  let consulta;
  beforeAll(async () => {
    const { helena } = await medicos();
    const p = await criarPaciente();
    consulta = (await agendar("joana", { paciente: p, medico: helena, inicio: await horarioLivre(helena, 5) })).body;
  });

  test("CT-027 [3.1] paciente não confirma consulta", async () => {
    expect((await (await como("ana")).patch(`/api/consultas/${consulta._id}/confirmar`)).status).toBe(403);
  });
  test("CT-028 [3.1] médico não agenda consulta", async () => {
    const { helena } = await medicos();
    const r = await agendar("helena", { paciente: { _id: consulta.paciente._id }, medico: helena, inicio: await horarioLivre(helena, 6) });
    expect(r.status).toBe(403);
  });
  test("CT-029 [3.1] secretária não acessa o relatório financeiro", async () => {
    expect((await (await como("joana")).get("/api/relatorios/financeiro?inicio=2026-01-01&fim=2026-01-31")).status).toBe(403);
  });
  test("CT-030 [3.1] médico vê só o próprio relatório de consultas, mesmo pedindo outro médico", async () => {
    const { ricardo } = await medicos();
    const hoje = new Date(); const ini = new Date(hoje.getTime() - 60 * 864e5);
    const r = await (await como("helena")).get(`/api/relatorios/consultas?inicio=${isoLocal(ini)}&fim=${isoLocal(hoje)}&medicoId=${ricardo._id}`);
    expect(r.status).toBe(200);
    expect(r.body.porMedico.every(m => m.medico.includes("Helena"))).toBe(true);
  });
  test("CT-031 [3.1] paciente não lista fichas de pacientes", async () => {
    expect((await (await como("ana")).get("/api/pacientes")).status).toBe(403);
  });
  test("CT-032 [3.1, RNF02] secretária não vê o prontuário ao abrir uma consulta (DEF-07)", async () => {
    const lista = await (await como("admin")).get("/api/consultas?status=REALIZADA");
    const r = await (await como("joana")).get(`/api/consultas/${lista.body[0]._id}`);
    expect(r.status).toBe(200);
    expect(r.body.prontuario).toBeFalsy();
  });
  test("CT-033 [3.1] paciente não abre consulta de outro paciente", async () => {
    expect((await (await como("ana")).get(`/api/consultas/${consulta._id}`)).status).toBe(403);
  });
  test("CT-034 [3.1, RN14] secretária não baixa receita", async () => {
    const lista = await (await como("admin")).get("/api/consultas?status=REALIZADA");
    expect((await (await como("joana")).get(`/api/consultas/${lista.body[0]._id}/receita.pdf`)).status).toBe(403);
  });
  test("CT-035 [3.1] médico não altera o próprio valor de consulta (DEF-08)", async () => {
    const helena = await como("helena");
    const antes = (await helena.get("/api/perfil")).body.valorConsulta;
    await helena.put("/api/perfil", { valorConsulta: 1 });
    const depois = (await helena.get("/api/perfil")).body.valorConsulta;
    if (depois !== antes) await (await como("admin")).put(`/api/usuarios/${(await helena.get("/api/perfil")).body._id}`, { valorConsulta: antes });
    expect(depois).toBe(antes);
  });
  test.each([
    ["paciente lista contas de acesso", "ana", "get", "/api/usuarios"],
    ["médico lista contas de acesso", "helena", "get", "/api/usuarios"],
    ["secretária lista contas de acesso", "joana", "get", "/api/usuarios"],
    ["paciente pede relatório de consultas", "ana", "get", "/api/relatorios/consultas?inicio=2026-01-01&fim=2026-01-31"],
    ["médico cadastra ficha de paciente", "helena", "post", "/api/pacientes"],
  ])("CT-036 [3.1] %s recebe 403", async (_, conta, metodo, url) => {
    const r = await (await como(conta))[metodo](url, {});
    expect(r.status).toBe(403);
  });
});
