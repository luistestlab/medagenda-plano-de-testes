// Passos dos cenários Gherkin (RN07, RN09, RN12)
const { Given, When, Then, setDefaultTimeout } = require("@cucumber/cucumber");
const assert = require("assert");
const {
  como, criarPaciente, criarPacienteComConta, medicos, horarioLivre, horarioLivreEntre, horariosLivres, agendar,
  proximoDiaDeAtendimento, proximoDiaSemAtendimento, emHorario, HORA, MIN,
} = require("../../support/api");

setDefaultTimeout(60000);
const chave = nome => nome.toLowerCase();

Given("que estou autenticada como {string}", function (conta) { this.conta = conta; });
Given("existe uma ficha de paciente nova", async function () { this.paciente = await criarPaciente(); });

When("eu agendo com {string} num dia em que ele não atende às {string}", async function (nome, hhmm) {
  const m = (await medicos())[chave(nome)];
  this.resposta = await agendar(this.conta, { paciente: this.paciente, medico: m, inicio: emHorario(proximoDiaSemAtendimento(m, 2), hhmm) });
});

When("eu agendo com {string} num dia de atendimento às {string}", async function (nome, hhmm) {
  const m = (await medicos())[chave(nome)];
  // procura um dia em que o horário do bloco correspondente esteja livre
  const ref = hhmm >= "12:00" ? "11:30" : hhmm.slice(0, 2) === "11" ? "11:30" : hhmm;
  let dia;
  for (let k = 0; k < 40 && !dia; k++) {
    const d = proximoDiaDeAtendimento(m, 10 + k);
    if ((await horariosLivres(m, d)).some(h => h.getTime() === emHorario(d, ref).getTime())) dia = d;
  }
  this.resposta = await agendar(this.conta, { paciente: this.paciente, medico: m, inicio: emHorario(dia, hhmm) });
});

Given("que o paciente já tem {int} consultas futuras {string}", async function (qtd, situacao) {
  const { helena } = await medicos();
  const api = await como(this.conta);
  for (let i = 0; i < qtd; i++) {
    const c = (await agendar(this.conta, { paciente: this.paciente, medico: helena, inicio: await horarioLivre(helena, 12 + i * 2) })).body;
    if (situacao === "confirmadas") await api.patch(`/api/consultas/${c._id}/confirmar`);
  }
});

When("eu agendo mais uma consulta para ele", async function () {
  const { helena } = await medicos();
  this.resposta = await agendar(this.conta, { paciente: this.paciente, medico: helena, inicio: await horarioLivre(helena, 25) });
});

Given("que sou um paciente com uma consulta daqui a mais de 3 dias", async function () {
  const { ficha, token } = await criarPacienteComConta();
  const { helena } = await medicos();
  this.token = token;
  this.consulta = (await agendar("joana", { paciente: ficha, medico: helena, inicio: await horarioLivre(helena, 4) })).body;
});

Given("que sou um paciente com uma consulta entre {int} e {int} horas a partir de agora", async function (min, max) {
  const alvo = await horarioLivreEntre(min * HORA + 30 * MIN, max * HORA - 30 * MIN);
  if (!alvo) return "skipped";
  const { ficha, token } = await criarPacienteComConta();
  this.token = token;
  this.consulta = (await agendar("joana", { paciente: ficha, medico: alvo.medico, inicio: alvo.inicio })).body;
});

When("eu cancelo a consulta pelo portal informando o motivo {string}", async function (motivo) {
  this.resposta = await (await como(this.token)).patch(`/api/consultas/${this.consulta._id}/cancelar`, { motivo });
});

When("a recepção cancela a consulta informando o motivo {string}", async function (motivo) {
  this.resposta = await (await como("joana")).patch(`/api/consultas/${this.consulta._id}/cancelar`, { motivo });
});

Then("o sistema responde com o código {int}", function (codigo) {
  assert.strictEqual(this.resposta.status, codigo, `esperado ${codigo}, recebido ${this.resposta.status}: ${JSON.stringify(this.resposta.body).slice(0, 200)}`);
});

Then("a mensagem de erro contém {string}", function (trecho) {
  assert.match(this.resposta.body.erro, new RegExp(trecho, "i"));
});

Then("a consulta fica com a situação {string}", function (situacao) {
  assert.strictEqual(this.resposta.body.status, situacao);
});
