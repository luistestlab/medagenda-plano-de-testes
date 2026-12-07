// Ciclo de vida da consulta (RN11) — transição de estados; cancelamento (RN12); prontuário (RN13)
const { como, criarPaciente, criarPacienteComConta, medicos, horarioLivre, horarioLivreEntre, agendar, HORA, MIN } = require("../support/api");

async function consultaDeHoje() {
  // horário livre de hoje, ainda no futuro, para poder iniciar o atendimento "no dia da consulta"
  const alvo = await horarioLivreEntre(5 * MIN, 12 * HORA);
  if (!alvo || new Date(alvo.inicio).toDateString() !== new Date().toDateString()) return null;
  const c = (await agendar("joana", { paciente: await criarPaciente(), medico: alvo.medico, inicio: alvo.inicio })).body;
  return { c, conta: alvo.conta };
}

async function consultaFutura(dias = 6) {
  const { helena } = await medicos();
  return (await agendar("joana", { paciente: await criarPaciente(), medico: helena, inicio: await horarioLivre(helena, dias) })).body;
}

describe("Transição de estados (RN11)", () => {
  test("CT-053 [RN11, RF08] caminho válido: Agendada → Confirmada → Em atendimento → Realizada", async () => {
    const hoje = await consultaDeHoje();
    if (!hoje) throw new Error("BLOQUEADO: sem horário livre hoje");
    const { c, conta } = hoje;
    const joana = await como("joana"), medico = await como(conta);
    expect((await joana.patch(`/api/consultas/${c._id}/confirmar`)).body.status).toBe("CONFIRMADA");
    expect((await medico.patch(`/api/consultas/${c._id}/iniciar`)).body.status).toBe("EM_ATENDIMENTO");
    expect((await medico.put(`/api/consultas/${c._id}/prontuario`, { queixa: "QA", diagnostico: "Teste", atestadoDias: 2, prescricao: [{ medicamento: "Dipirona 500 mg", posologia: "1 cp 6/6 h" }] })).status).toBe(200);
    expect((await medico.patch(`/api/consultas/${c._id}/finalizar`)).body.status).toBe("REALIZADA");
  });

  test("CT-054 [RN11] transição inválida: iniciar atendimento de consulta só agendada (não confirmada)", async () => {
    const c = await consultaFutura();
    expect((await (await como("helena")).patch(`/api/consultas/${c._id}/iniciar`)).status).toBe(422);
  });

  test("CT-055 [RN11] atendimento só pode ser iniciado no dia da consulta (DEF-15)", async () => {
    const c = await consultaFutura(4);
    await (await como("joana")).patch(`/api/consultas/${c._id}/confirmar`);
    const r = await (await como("helena")).patch(`/api/consultas/${c._id}/iniciar`);
    expect(r.status).toBe(422);
  });

  test("CT-056 [RN11] não é possível finalizar sem prontuário com diagnóstico", async () => {
    const hoje = await consultaDeHoje();
    if (!hoje) throw new Error("BLOQUEADO: sem horário livre hoje");
    const { c, conta } = hoje;
    await (await como("joana")).patch(`/api/consultas/${c._id}/confirmar`);
    const medico = await como(conta);
    await medico.patch(`/api/consultas/${c._id}/iniciar`);
    await medico.put(`/api/consultas/${c._id}/prontuario`, { queixa: "QA", diagnostico: "" });
    expect((await medico.patch(`/api/consultas/${c._id}/finalizar`)).status).toBe(422);
  });

  test("CT-057 [RN11] consulta realizada (estado final) não pode ser cancelada (DEF-16)", async () => {
    const realizada = (await (await como("admin")).get("/api/consultas?status=REALIZADA")).body[0];
    const r = await (await como("joana")).patch(`/api/consultas/${realizada._id}/cancelar`, { motivo: "QA" });
    expect(r.status).toBe(422);
  });

  test("CT-058 [RN11] consulta cancelada (estado final) não pode ser confirmada", async () => {
    const c = await consultaFutura(7);
    const joana = await como("joana");
    await joana.patch(`/api/consultas/${c._id}/cancelar`, { motivo: "QA" });
    expect((await joana.patch(`/api/consultas/${c._id}/confirmar`)).status).toBe(422);
  });

  test("CT-059 [RN11] falta não pode ser registrada antes do horário da consulta", async () => {
    const c = await consultaFutura(8);
    expect((await (await como("joana")).patch(`/api/consultas/${c._id}/falta`)).status).toBe(422);
  });
});

describe("Cancelamento pelo paciente (RN12)", () => {
  test("CT-060 [RN12] valor limite: paciente não cancela com menos de 24 horas (consulta entre 12 h e 24 h) (DEF-17)", async () => {
    const alvo = await horarioLivreEntre(12 * HORA + 30 * MIN, 23 * HORA + 30 * MIN);
    if (!alvo) throw new Error("BLOQUEADO: sem horário livre entre 12h30 e 23h30 a partir de agora");
    const { ficha, token } = await criarPacienteComConta();
    const c = (await agendar("joana", { paciente: ficha, medico: alvo.medico, inicio: alvo.inicio })).body;
    const r = await (await como(token)).patch(`/api/consultas/${c._id}/cancelar`, { motivo: "QA" });
    expect(r.status).toBe(422);
  });

  test("CT-061 [RN12] paciente cancela com mais de 24 horas de antecedência", async () => {
    const { ficha, token } = await criarPacienteComConta();
    const { helena } = await medicos();
    const c = (await agendar("joana", { paciente: ficha, medico: helena, inicio: await horarioLivre(helena, 5) })).body;
    const r = await (await como(token)).patch(`/api/consultas/${c._id}/cancelar`, { motivo: "Viagem" });
    expect(r.status).toBe(200);
    expect(r.body.status).toBe("CANCELADA");
  });

  test("CT-062 [RN12] recepção cancela consulta com menos de 24 horas", async () => {
    const alvo = await horarioLivreEntre(30 * MIN, 23 * HORA);
    if (!alvo) throw new Error("BLOQUEADO: sem horário livre nas próximas 23 horas");
    const c = (await agendar("joana", { paciente: await criarPaciente(), medico: alvo.medico, inicio: alvo.inicio })).body;
    expect((await (await como("joana")).patch(`/api/consultas/${c._id}/cancelar`, { motivo: "Paciente ligou" })).status).toBe(200);
  });
});

describe("Prontuário (RN13)", () => {
  async function emAtendimento() {
    const hoje = await consultaDeHoje();
    if (!hoje) return null;
    await (await como("joana")).patch(`/api/consultas/${hoje.c._id}/confirmar`);
    await (await como(hoje.conta)).patch(`/api/consultas/${hoje.c._id}/iniciar`);
    return hoje;
  }

  test("CT-063 [RN13] valor limite: atestado de 16 dias é recusado e de 15 dias é aceito", async () => {
    const h = await emAtendimento();
    if (!h) throw new Error("BLOQUEADO: sem horário livre hoje");
    const medico = await como(h.conta);
    expect((await medico.put(`/api/consultas/${h.c._id}/prontuario`, { diagnostico: "QA", atestadoDias: 16 })).status).toBe(400);
    expect((await medico.put(`/api/consultas/${h.c._id}/prontuario`, { diagnostico: "QA", atestadoDias: 15 })).status).toBe(200);
  });

  test("CT-064 [RN13] valor limite: atestado de -1 dia é recusado (DEF-18)", async () => {
    const h = await emAtendimento();
    if (!h) throw new Error("BLOQUEADO: sem horário livre hoje");
    const r = await (await como(h.conta)).put(`/api/consultas/${h.c._id}/prontuario`, { diagnostico: "QA", atestadoDias: -1 });
    expect(r.status).toBe(400);
  });

  test("CT-065 [RN13, 3.1] médico que não é o da consulta não registra prontuário (DEF-19)", async () => {
    const h = await emAtendimento();
    if (!h) throw new Error("BLOQUEADO: sem horário livre hoje");
    const outro = h.conta === "ricardo" ? "helena" : "ricardo";
    const r = await (await como(outro)).put(`/api/consultas/${h.c._id}/prontuario`, { diagnostico: "Registro indevido" });
    expect(r.status).toBe(403);
  });

  test("CT-066 [RN13] prontuário não pode ser registrado fora do atendimento", async () => {
    const c = await consultaFutura(9);
    expect((await (await como("helena")).put(`/api/consultas/${c._id}/prontuario`, { diagnostico: "QA" })).status).toBe(422);
  });
});
