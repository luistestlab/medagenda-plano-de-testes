// Documentos em PDF (RF09, RN14, RN19) e notificações (RF11, RF12, RN15)
const { como, criarPaciente, criarPacienteComConta, medicos, horarioLivre, agendar, isoLocal, DIA } = require("../support/api");
const { baixarPdf } = require("../support/pdf");

const dataHoraBR = /\d{2}\/\d{2}\/\d{4},? \d{2}:\d{2}/;

describe("Documentos em PDF (RN14, RN19)", () => {
  let realizadaComReceita;
  beforeAll(async () => {
    const lista = (await (await como("admin")).get("/api/consultas?status=REALIZADA&ordem=desc")).body;
    for (const c of lista) {
      const det = (await (await como("admin")).get(`/api/consultas/${c._id}`)).body;
      if (det.prontuario && det.prontuario.prescricao.length) { realizadaComReceita = det; break; }
    }
  });

  test("CT-067 [RN14] receita de consulta que ainda não foi realizada é recusada", async () => {
    const { helena } = await medicos();
    const c = (await agendar("joana", { paciente: await criarPaciente(), medico: helena, inicio: await horarioLivre(helena, 6) })).body;
    expect((await baixarPdf("admin", `/api/consultas/${c._id}/receita.pdf`)).status).toBe(422);
  });

  test("CT-068 [RF09, RN14, RN19] comprovante em PDF traz cabeçalho da clínica, paciente e data dd/mm/aaaa hh:mm", async () => {
    const { ficha, token: t } = await criarPacienteComConta();
    const { helena } = await medicos();
    const c = (await agendar("joana", { paciente: ficha, medico: helena, inicio: await horarioLivre(helena, 5) })).body;
    const pdf = await baixarPdf(t, `/api/consultas/${c._id}/comprovante.pdf`);
    expect(pdf.status).toBe(200);
    expect(pdf.tipo).toMatch(/application\/pdf/);
    expect(pdf.texto).toContain("Clínica MedAgenda");
    expect(pdf.texto).toContain(ficha.nome);
    expect(pdf.texto).toMatch(dataHoraBR);
    expect(pdf.texto).toMatch(/R\$\s?200,00/);
  });

  test("CT-069 [RN14] receita traz medicamento, nome e CRM do médico", async () => {
    const c = realizadaComReceita;
    const pdf = await baixarPdf("admin", `/api/consultas/${c._id}/receita.pdf`);
    expect(pdf.status).toBe(200);
    expect(pdf.texto).toContain(c.prontuario.prescricao[0].medicamento);
    expect(pdf.texto).toContain(c.medico.nome);
    expect(pdf.texto).toContain(c.medico.crm);
  });

  test("CT-070 [RN19] relatório de consultas em PDF mostra data com ano e hora de Brasília (DEF-20)", async () => {
    const lista = (await (await como("admin")).get("/api/consultas?status=REALIZADA&ordem=desc")).body;
    const c = lista[0];
    const dia = new Date(c.inicio);
    const pdf = await baixarPdf("admin", `/api/relatorios/consultas.pdf?inicio=${isoLocal(dia)}&fim=${isoLocal(new Date(dia.getTime() + DIA))}`);
    expect(pdf.status).toBe(200);
    const esperado = new Date(c.inicio).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" });
    expect(pdf.texto).toContain(esperado);
  });
});

describe("Notificações (RN15)", () => {
  test("CT-071 [RF11, RN15] agendamento notifica o paciente e o médico", async () => {
    const { ficha, token: t } = await criarPacienteComConta();
    const { marina } = await medicos();
    const marinaApi = await como("marina");
    const antes = (await marinaApi.get("/api/notificacoes/contagem")).body.naoLidas;
    await agendar("joana", { paciente: ficha, medico: marina, inicio: await horarioLivre(marina, 6) });
    const doPaciente = (await (await como(t)).get("/api/notificacoes")).body;
    expect(doPaciente.some(n => n.titulo === "Consulta agendada")).toBe(true);
    expect((await marinaApi.get("/api/notificacoes/contagem")).body.naoLidas).toBe(antes + 1);
  });

  test("CT-072 [RF11, RN15] \"Marcar todas como lidas\" zera o contador mesmo com mais de 10 não lidas (DEF-21)", async () => {
    const { ficha, token: t } = await criarPacienteComConta();
    const { helena } = await medicos();
    const joana = await como("joana");
    for (let i = 0; i < 4; i++) {
      const c = (await agendar("joana", { paciente: ficha, medico: helena, inicio: await horarioLivre(helena, 20 + i * 3) })).body;
      await joana.patch(`/api/consultas/${c._id}/confirmar`);
      await joana.patch(`/api/consultas/${c._id}/cancelar`, { motivo: "QA" });
    }
    const paciente = await como(t);
    expect((await paciente.get("/api/notificacoes/contagem")).body.naoLidas).toBeGreaterThan(10);
    await paciente.patch("/api/notificacoes/lidas");
    expect((await paciente.get("/api/notificacoes/contagem")).body.naoLidas).toBe(0);
  });
});
