// Autenticação, sessão e contas de acesso: RF01, RF02, RN01–RN04, RN06, RNF01, RNF02
const { http, como, CONTAS, sufixo, criarPaciente, loginCom } = require("../support/api");

describe("Autenticação e sessão", () => {
  test.each(["admin", "helena", "joana", "ana"])("CT-001 [RF01] login válido do perfil %s devolve token", async conta => {
    const [email, senha] = CONTAS[conta];
    const r = await http().post("/api/auth/login").send({ email, senha });
    expect(r.status).toBe(200);
    expect(typeof r.body.token).toBe("string");
    expect(r.body.usuario.senhaHash).toBeUndefined();
  });

  test("CT-002 [RF01, RNF01, RNF07] senha errada devolve 401 com mensagem em português e sem detalhes internos", async () => {
    const r = await http().post("/api/auth/login").send({ email: "joana.lima@medagenda.dev", senha: "Errada@2026" });
    expect(r.status).toBe(401);
    expect(r.body.erro).toMatch(/senha inválidos/i);
    expect(JSON.stringify(r.body)).not.toMatch(/stack|mongo|bcrypt|Error:/i);
  });

  test("CT-003 [RN04] conta desativada não consegue entrar (DEF-01)", async () => {
    const [email, senha] = CONTAS.pedro;
    const r = await http().post("/api/auth/login").send({ email, senha });
    expect(r.status).not.toBe(200);
    expect(r.body.token).toBeUndefined();
  });

  test("CT-004 [RNF01] rota protegida sem token devolve 401", async () => {
    const r = await http().get("/api/consultas");
    expect(r.status).toBe(401);
  });

  test("CT-005 [RNF02] token adulterado devolve 401", async () => {
    const r = await http().get("/api/perfil").set("Authorization", "Bearer eyJhbGciOiJIUzI1NiJ9.e30.assinatura-falsa");
    expect(r.status).toBe(401);
  });
});

describe("Contas de acesso", () => {
  const medicoValido = () => ({
    nome: `Dr. QA ${sufixo()}`, email: `qa.medico.${sufixo()}@teste.dev`, senha: "Medico@2026", perfil: "MEDICO",
    crm: "CRM/PB 54321", especialidade: "Dermatologia", valorConsulta: 180, duracaoConsulta: 30,
    agenda: [{ diaSemana: 6, inicio: "08:00", fim: "12:00" }],
  });

  test("CT-006 [RF02, RN01, RN06] administrador cria conta de médico válida", async () => {
    const r = await (await como("admin")).post("/api/usuarios", medicoValido());
    expect(r.status).toBe(201);
    expect(r.body.perfil).toBe("MEDICO");
    expect(r.body.senhaHash).toBeUndefined();
  });

  test("CT-007 [RN01] não é possível criar outro administrador", async () => {
    const r = await (await como("admin")).post("/api/usuarios", { ...medicoValido(), perfil: "ADMIN" });
    expect(r.status).toBe(400);
  });

  test("CT-008 [RN01, 3.1] secretária não pode criar conta de acesso (DEF-02)", async () => {
    const ficha = await criarPaciente();
    const r = await (await como("joana")).post("/api/usuarios", {
      nome: ficha.nome, email: `qa.${sufixo()}@teste.dev`, senha: "Teste@2026", perfil: "PACIENTE", pacienteId: ficha._id,
    });
    expect(r.status).toBe(403);
  });

  test("CT-009 [RN01] ficha que já tem conta não aceita uma segunda conta", async () => {
    const ficha = await criarPaciente();
    const admin = await como("admin");
    const base = { nome: ficha.nome, senha: "Teste@2026", perfil: "PACIENTE", pacienteId: ficha._id };
    expect((await admin.post("/api/usuarios", { ...base, email: `qa.${sufixo()}@teste.dev` })).status).toBe(201);
    const r = await admin.post("/api/usuarios", { ...base, email: `qa.${sufixo()}@teste.dev` });
    expect(r.status).toBe(409);
  });

  test("CT-010 [RN02] e-mail repetido com letras maiúsculas é recusado", async () => {
    const r = await (await como("admin")).post("/api/usuarios", { ...medicoValido(), email: "HELENA.COSTA@MEDAGENDA.DEV" });
    expect(r.status).toBe(409);
  });

  test("CT-011 [RN03] valor limite: senha com 7 caracteres é recusada", async () => {
    const r = await (await como("admin")).post("/api/usuarios", { ...medicoValido(), senha: "Abcde12" });
    expect(r.status).toBe(400);
  });

  test("CT-012 [RN03] valor limite: senha com 8 caracteres válida é aceita", async () => {
    const r = await (await como("admin")).post("/api/usuarios", { ...medicoValido(), senha: "Abcdef12" });
    expect(r.status).toBe(201);
  });

  test("CT-013 [RN03] partição: senha sem letra maiúscula é recusada", async () => {
    const r = await (await como("admin")).post("/api/usuarios", { ...medicoValido(), senha: "abcdef12" });
    expect(r.status).toBe(400);
  });

  test("CT-014 [RN03] troca da própria senha por uma senha fraca é recusada (DEF-03)", async () => {
    const admin = await como("admin");
    const email = `qa.sec.${sufixo()}@teste.dev`;
    await admin.post("/api/usuarios", { nome: "Secretária QA", email, senha: "Teste@2026", perfil: "SECRETARIA" });
    const t = await loginCom(email, "Teste@2026");
    const r = await (await como(t)).put("/api/perfil/senha", { senhaAtual: "Teste@2026", novaSenha: "123" });
    expect(r.status).toBe(400);
  });

  test("CT-015 [RN03] troca de senha com senha atual incorreta é recusada", async () => {
    const r = await (await como("carlos")).put("/api/perfil/senha", { senhaAtual: "Errada@2026", novaSenha: "Nova@2026x" });
    expect(r.status).toBe(400);
  });

  test("CT-016 [RN04] administrador não consegue desativar a própria conta", async () => {
    const admin = await como("admin");
    const eu = await admin.get("/api/perfil");
    const r = await admin.patch(`/api/usuarios/${eu.body._id}/ativo`, { ativo: false });
    expect(r.status).toBe(422);
  });

  test("CT-017 [RNF02] listagem de usuários não expõe hash de senha", async () => {
    const r = await (await como("admin")).get("/api/usuarios");
    expect(r.status).toBe(200);
    expect(JSON.stringify(r.body)).not.toMatch(/senhaHash|\$2[aby]\$/);
  });

  test.each([
    ["duração de 25 minutos", { duracaoConsulta: 25 }],
    ["CRM fora do formato", { crm: "12345-PB" }],
    ["valor da consulta igual a zero", { valorConsulta: 0 }],
  ])("CT-018 [RN06] partição: médico com %s é recusado", async (_, extra) => {
    const r = await (await como("admin")).post("/api/usuarios", { ...medicoValido(), ...extra });
    expect(r.status).toBe(400);
  });
});
