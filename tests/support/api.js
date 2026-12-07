// Utilitários compartilhados pelos testes de API e BDD.
const request = require("supertest");

const API = process.env.API_URL || "http://localhost:3000";
const http = () => request(API);

const CONTAS = {
  admin: ["admin@medagenda.dev", "Admin@2026"],
  helena: ["helena.costa@medagenda.dev", "Medico@2026"],
  ricardo: ["ricardo.alves@medagenda.dev", "Medico@2026"],
  marina: ["marina.duarte@medagenda.dev", "Medico@2026"],
  joana: ["joana.lima@medagenda.dev", "Secretaria@2026"],
  pedro: ["pedro.santos@medagenda.dev", "Secretaria@2026"],
  ana: ["ana.souza@email.dev", "Paciente@2026"],
  carlos: ["carlos.lima@email.dev", "Paciente@2026"],
  fernanda: ["fernanda.rocha@email.dev", "Paciente@2026"],
  luiza: ["luiza.costa@email.dev", "Paciente@2026"],
};

const cacheTokens = {};
async function token(conta) {
  if (cacheTokens[conta]) return cacheTokens[conta];
  const [email, senha] = CONTAS[conta];
  const r = await http().post("/api/auth/login").send({ email, senha });
  if (r.status !== 200) throw new Error(`login ${conta}: ${r.status} ${JSON.stringify(r.body)}`);
  cacheTokens[conta] = r.body.token;
  return r.body.token;
}

async function loginCom(email, senha) {
  const r = await http().post("/api/auth/login").send({ email, senha });
  return r.body.token;
}

// Requisição autenticada: como(conta | token).get("/api/...")
function como(conta) {
  // O token é obtido antes de montar a requisição: um supertest "Test" é thenable e seria executado ao ser devolvido por um async
  const chamar = async (metodo, url, corpo) => {
    const t = conta.length > 40 ? conta : await token(conta);
    const req = http()[metodo](url).set("Authorization", `Bearer ${t}`);
    return corpo === undefined ? req : req.send(corpo);
  };
  return {
    get: url => chamar("get", url),
    post: (url, corpo) => chamar("post", url, corpo || {}),
    put: (url, corpo) => chamar("put", url, corpo || {}),
    patch: (url, corpo) => chamar("patch", url, corpo || {}),
    delete: url => chamar("delete", url),
  };
}

// ---------- dados de teste ----------
function gerarCpf() {
  const d = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));
  const dv = n => { const s = d.slice(0, n).reduce((a, x, i) => a + x * (n + 1 - i), 0); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
  d.push(dv(9)); d.push(dv(10));
  const s = d.join("");
  return `${s.slice(0, 3)}.${s.slice(3, 6)}.${s.slice(6, 9)}-${s.slice(9)}`;
}
const sufixo = () => `${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;

async function criarPaciente(extra = {}) {
  const r = await (await como("joana")).post("/api/pacientes", {
    nome: `QA Paciente ${sufixo()}`, cpf: gerarCpf(), dataNascimento: "1990-05-10",
    telefone: "(83) 99999-0000", convenio: "Particular", ...extra,
  });
  if (r.status !== 201) throw new Error(`criarPaciente: ${r.status} ${JSON.stringify(r.body)}`);
  return r.body;
}

// Cria ficha + conta de paciente e devolve { ficha, token }
async function criarPacienteComConta() {
  const ficha = await criarPaciente();
  const email = `qa.${sufixo()}@teste.dev`;
  const senha = "Teste@2026";
  const r = await (await como("admin")).post("/api/usuarios", { nome: ficha.nome, email, senha, perfil: "PACIENTE", pacienteId: ficha._id });
  if (r.status !== 201) throw new Error(`criarConta: ${r.status} ${JSON.stringify(r.body)}`);
  return { ficha, email, senha, token: await loginCom(email, senha) };
}

let cacheMedicos;
async function medicos() {
  if (!cacheMedicos) {
    const r = await (await como("admin")).get("/api/medicos");
    cacheMedicos = {
      helena: r.body.find(m => m.nome.includes("Helena")),
      ricardo: r.body.find(m => m.nome.includes("Ricardo")),
      marina: r.body.find(m => m.nome.includes("Marina")),
    };
  }
  return cacheMedicos;
}

// ---------- datas ----------
const MIN = 60 * 1000, HORA = 60 * MIN, DIA = 24 * HORA;
const isoLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
// Data (00:00 local) do próximo dia em que o médico atende, a partir de "dias" à frente
function proximoDiaDeAtendimento(medico, dias = 1) {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + dias);
  while (!medico.agenda.some(b => b.diaSemana === d.getDay())) d.setDate(d.getDate() + 1);
  return d;
}
function proximoDiaSemAtendimento(medico, dias = 1) {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + dias);
  while (medico.agenda.some(b => b.diaSemana === d.getDay())) d.setDate(d.getDate() + 1);
  return d;
}
const emHorario = (dia, hhmm) => { const [h, m] = hhmm.split(":").map(Number); const d = new Date(dia); d.setHours(h, m, 0, 0); return d; };

// Horários livres de um médico numa data (ISO strings)
async function horariosLivres(medico, dia, conta = "joana") {
  const r = await (await como(conta)).get(`/api/medicos/${medico._id}/horarios?data=${isoLocal(dia)}`);
  return (r.body.horarios || []).map(h => new Date(h));
}
// Primeiro horário livre do médico a partir de "dias" à frente, escolhendo aleatoriamente para evitar colisões
async function horarioLivre(medico, dias = 3, filtro = () => true) {
  for (let k = 0; k < 40; k++) {
    const dia = proximoDiaDeAtendimento(medico, dias + k);
    const livres = (await horariosLivres(medico, dia)).filter(filtro);
    if (livres.length) return livres[Math.floor(Math.random() * livres.length)];
  }
  throw new Error("sem horário livre");
}
// Médico criado pelos próprios testes, com agenda de 24 h todos os dias (consultas de 15 min).
// Deixa os casos que dependem de "agora" (RN08, RN11, RN12, RN13) executáveis em qualquer horário.
let cacheMedicoQA;
async function medicoQA() {
  if (cacheMedicoQA) return cacheMedicoQA;
  const email = `qa.medico24h.${sufixo()}@teste.dev`, senha = "Medico@2026";
  const r = await (await como("admin")).post("/api/usuarios", {
    nome: `Dr. QA Plantão ${sufixo()}`, email, senha, perfil: "MEDICO", crm: "CRM/PB 99999", especialidade: "Clínica Geral",
    valorConsulta: 100, duracaoConsulta: 15, agenda: [0, 1, 2, 3, 4, 5, 6].map(d => ({ diaSemana: d, inicio: "00:00", fim: "23:59" })),
  });
  if (r.status !== 201) throw new Error(`medicoQA: ${r.status} ${JSON.stringify(r.body)}`);
  cacheMedicoQA = { ...r.body, conta: await loginCom(email, senha) };
  return cacheMedicoQA;
}

// Horário livre cujo início fica dentro de [minMs, maxMs] a partir de agora. Devolve { medico, inicio, conta }
async function horarioLivreEntre(minMs, maxMs) {
  const ms = await medicos();
  const agora = Date.now();
  for (const m of [await medicoQA(), ms.helena, ms.marina, ms.ricardo]) {
    for (let dias = 0; dias <= 3; dias++) {
      const dia = new Date(); dia.setHours(0, 0, 0, 0); dia.setDate(dia.getDate() + dias);
      const livres = await horariosLivres(m, dia);
      const h = livres.find(x => x.getTime() - agora >= minMs && x.getTime() - agora <= maxMs);
      if (h) return { medico: m, inicio: h, conta: m.conta || { Helena: "helena", Ricardo: "ricardo", Marina: "marina" }[m.nome.split(" ")[1]] };
    }
  }
  return null;
}

async function agendar(conta, { paciente, medico, inicio, tipo = "PRIMEIRA", motivo = "QA" }) {
  return (await como(conta)).post("/api/consultas", {
    pacienteId: paciente && paciente._id, medicoId: medico._id, inicio: new Date(inicio).toISOString(), tipo, motivo,
  });
}

module.exports = {
  API, http, como, token, loginCom, CONTAS, gerarCpf, sufixo, criarPaciente, criarPacienteComConta, medicos,
  MIN, HORA, DIA, isoLocal, proximoDiaDeAtendimento, proximoDiaSemAtendimento, emHorario, horariosLivres, horarioLivre,
  horarioLivreEntre, agendar, medicoQA,
};
