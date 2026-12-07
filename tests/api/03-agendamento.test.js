// Agendamento: RF04–RF06, RN07–RN10, RNF06
const {
  como, criarPaciente, criarPacienteComConta, medicos, horarioLivre, horarioLivreEntre, horariosLivres, agendar,
  proximoDiaDeAtendimento, proximoDiaSemAtendimento, emHorario, MIN, HORA, DIA,
} = require("../support/api");

// Primeiro dia de atendimento (a partir de "dias") em que o horário informado está livre
async function diaComHorarioLivre(medico, hhmm, dias = 7) {
  for (let k = 0; k < 30; k++) {
    const dia = proximoDiaDeAtendimento(medico, dias + k);
    const alvo = emHorario(dia, hhmm).getTime();
    if ((await horariosLivres(medico, dia)).some(h => h.getTime() === alvo)) return dia;
  }
  throw new Error("sem dia livre");
}

describe("Horários livres (RF04)", () => {
  test("CT-037 [RF04, RN07] partição: dia em que o médico não atende não tem horários e o encaixe é recusado", async () => {
    const { ricardo } = await medicos();
    const segunda = proximoDiaSemAtendimento(ricardo, 2);
    expect(await horariosLivres(ricardo, segunda)).toHaveLength(0);
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: ricardo, inicio: emHorario(segunda, "09:00") });
    expect(r.status).toBe(422);
    expect(r.body.erro).toMatch(/fora da agenda/i);
  });
});

describe("Regras do agendamento (RN07)", () => {
  test("CT-038 [RN07] valor limite: consulta que termina exatamente no fim do bloco é aceita (Helena 11:30–12:00)", async () => {
    const { helena } = await medicos();
    const dia = await diaComHorarioLivre(helena, "11:30");
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: helena, inicio: emHorario(dia, "11:30") });
    expect(r.status).toBe(201);
  });

  test("CT-039 [RN07] valor limite: consulta que ultrapassa o fim do bloco é recusada (Helena 11:40–12:10) (DEF-09)", async () => {
    const { helena } = await medicos();
    const dia = await diaComHorarioLivre(helena, "11:30", 9);
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: helena, inicio: emHorario(dia, "11:40") });
    expect(r.status).toBe(422);
  });

  test("CT-040 [RN07] sobreposição parcial com outra consulta do mesmo médico é recusada (DEF-10)", async () => {
    const { helena } = await medicos();
    const inicio = await horarioLivre(helena, 10, h => h.getHours() >= 14 && h.getHours() < 17);
    expect((await agendar("joana", { paciente: await criarPaciente(), medico: helena, inicio })).status).toBe(201);
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: helena, inicio: new Date(inicio.getTime() + 10 * MIN) });
    expect(r.status).toBe(409);
  });

  test("CT-041 [RN07] mesmo horário de uma consulta ativa é recusado com 409", async () => {
    const { marina } = await medicos();
    const inicio = await horarioLivre(marina, 10);
    expect((await agendar("joana", { paciente: await criarPaciente(), medico: marina, inicio })).status).toBe(201);
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: marina, inicio });
    expect(r.status).toBe(409);
  });

  test("CT-042 [RN07] horário de consulta cancelada volta a ficar livre", async () => {
    const { marina } = await medicos();
    const inicio = await horarioLivre(marina, 12);
    const c = (await agendar("joana", { paciente: await criarPaciente(), medico: marina, inicio })).body;
    await (await como("joana")).patch(`/api/consultas/${c._id}/cancelar`, { motivo: "QA" });
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: marina, inicio });
    expect(r.status).toBe(201);
  });

  test("CT-043 [RN07] recepção não consegue agendar em data e hora passadas (DEF-11)", async () => {
    const { helena } = await medicos();
    const semanaPassada = proximoDiaDeAtendimento(helena, -7);
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: helena, inicio: emHorario(semanaPassada, "10:00") });
    expect(r.status).toBe(422);
  });
});

describe("Antecedência mínima do paciente (RN08)", () => {
  test("CT-044 [RN08] valor limite: paciente não agenda com menos de 2 horas de antecedência (DEF-12)", async () => {
    const alvo = await horarioLivreEntre(10 * MIN, 2 * HORA - 5 * MIN);
    if (!alvo) throw new Error("BLOQUEADO: sem horário livre entre 10 min e 1h55 a partir de agora");
    const { token } = await criarPacienteComConta();
    const r = await agendar(token, { medico: alvo.medico, inicio: alvo.inicio });
    // se o agendamento indevido passar, libera o horário para o CT-045
    if (r.status === 201) await (await como("joana")).patch(`/api/consultas/${r.body._id}/cancelar`, { motivo: "limpeza do teste" });
    expect(r.status).toBe(422);
  });

  test("CT-045 [RN08] recepção agenda com menos de 2 horas (sem a restrição do paciente)", async () => {
    const alvo = await horarioLivreEntre(10 * MIN, 2 * HORA - 5 * MIN);
    if (!alvo) throw new Error("BLOQUEADO: sem horário livre entre 10 min e 1h55 a partir de agora");
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: alvo.medico, inicio: alvo.inicio });
    expect(r.status).toBe(201);
  });
});

describe("Limite de consultas futuras (RN09)", () => {
  test("CT-046 [RN09] valor limite: a 3ª consulta futura é aceita e a 4ª é recusada", async () => {
    const { helena } = await medicos();
    const p = await criarPaciente();
    for (let i = 0; i < 3; i++) {
      const r = await agendar("joana", { paciente: p, medico: helena, inicio: await horarioLivre(helena, 14 + i * 2) });
      expect(r.status).toBe(201);
    }
    const quarta = await agendar("joana", { paciente: p, medico: helena, inicio: await horarioLivre(helena, 22) });
    expect(quarta.status).toBe(422);
  });

  test("CT-047 [RN09] consultas confirmadas também contam no limite de 3 (DEF-13)", async () => {
    const { helena } = await medicos();
    const p = await criarPaciente();
    const joana = await como("joana");
    for (let i = 0; i < 3; i++) {
      const c = (await agendar("joana", { paciente: p, medico: helena, inicio: await horarioLivre(helena, 15 + i * 2) })).body;
      await joana.patch(`/api/consultas/${c._id}/confirmar`);
    }
    const quarta = await agendar("joana", { paciente: p, medico: helena, inicio: await horarioLivre(helena, 23) });
    expect(quarta.status).toBe(422);
  });
});

describe("Valor e retorno (RN10) — tabela de decisão", () => {
  test("CT-048 [RN10] retorno até 30 dias após consulta realizada com o mesmo médico é gratuito", async () => {
    const { helena } = await medicos();
    const realizadas = (await (await como("admin")).get(`/api/consultas?status=REALIZADA&medicoId=${helena._id}&ordem=desc`)).body;
    const base = realizadas.find(c => Date.now() - new Date(c.inicio).getTime() < 20 * DIA);
    const inicio = await horarioLivre(helena, 1, h => h.getTime() - new Date(base.inicio).getTime() < 29 * DIA);
    const r = await agendar("joana", { paciente: base.paciente, medico: helena, inicio, tipo: "RETORNO" });
    expect(r.status).toBe(201);
    expect(r.body.valor).toBe(0);
  });

  test("CT-049 [RN10] retorno sem consulta anterior com o médico é recusado", async () => {
    const { ricardo } = await medicos();
    const r = await agendar("joana", { paciente: await criarPaciente(), medico: ricardo, inicio: await horarioLivre(ricardo, 3), tipo: "RETORNO" });
    expect(r.status).toBe(422);
  });

  test("CT-050 [RN10] retorno baseado em consulta apenas agendada (não realizada) é recusado (DEF-14)", async () => {
    const { helena } = await medicos();
    const p = await criarPaciente();
    const primeira = await horarioLivre(helena, 4);
    expect((await agendar("joana", { paciente: p, medico: helena, inicio: primeira })).status).toBe(201);
    const inicio = await horarioLivre(helena, 8, h => h > primeira);
    const r = await agendar("joana", { paciente: p, medico: helena, inicio, tipo: "RETORNO" });
    expect(r.status).toBe(422);
  });

  test("CT-051 [RN10] primeira consulta é cobrada com o valor do médico e o convênio do paciente", async () => {
    const { ricardo } = await medicos();
    const p = await criarPaciente({ convenio: "Plano Saúde Vida" });
    const r = await agendar("joana", { paciente: p, medico: ricardo, inicio: await horarioLivre(ricardo, 5) });
    expect(r.status).toBe(201);
    expect(r.body.valor).toBe(350);
    expect(r.body.convenio).toBe("Plano Saúde Vida");
  });
});

describe("Confiabilidade (RNF06)", () => {
  test("CT-052 [RNF06] duas requisições simultâneas para o mesmo horário criam só uma consulta (DEF-30)", async () => {
    const { marina } = await medicos();
    const inicio = await horarioLivre(marina, 16);
    const [p1, p2] = [await criarPaciente(), await criarPaciente()];
    const rs = await Promise.all([
      agendar("joana", { paciente: p1, medico: marina, inicio }),
      agendar("joana", { paciente: p2, medico: marina, inicio }),
      agendar("admin", { paciente: p1, medico: marina, inicio }),
    ]);
    expect(rs.filter(r => r.status === 201)).toHaveLength(1);
  });
});
