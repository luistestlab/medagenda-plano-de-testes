// RNF03: horários livres e agenda do dia com 50 usuários simultâneos — p95 < 800 ms e menos de 1% de erros
import http from "k6/http";
import { check, sleep } from "k6";

const API = __ENV.API_URL || "http://localhost:3000";

export const options = {
  scenarios: { recepcao: { executor: "constant-vus", vus: 50, duration: "60s" } },
  thresholds: {
    "http_req_duration{rota:horarios}": ["p(95)<800"],
    "http_req_duration{rota:agenda}": ["p(95)<800"],
    http_req_failed: ["rate<0.01"],
  },
};

const iso = d => d.toISOString().slice(0, 10);

export function setup() {
  const login = http.post(`${API}/api/auth/login`, JSON.stringify({ email: "joana.lima@medagenda.dev", senha: "Secretaria@2026" }), { headers: { "Content-Type": "application/json" } });
  const token = login.json("token");
  const medicos = http.get(`${API}/api/medicos`, { headers: { Authorization: `Bearer ${token}` } }).json();
  return { token, medicos: medicos.map(m => m._id) };
}

export default function (dados) {
  const auth = { headers: { Authorization: `Bearer ${dados.token}` } };
  const medico = dados.medicos[Math.floor(Math.random() * dados.medicos.length)];
  const dia = new Date(Date.now() + (1 + Math.floor(Math.random() * 14)) * 864e5);
  const h = http.get(`${API}/api/medicos/${medico}/horarios?data=${iso(dia)}`, { ...auth, tags: { rota: "horarios" } });
  check(h, { "horários 200": r => r.status === 200 });
  const a = http.get(`${API}/api/consultas?data=${iso(new Date())}`, { ...auth, tags: { rota: "agenda" } });
  check(a, { "agenda 200": r => r.status === 200 });
  sleep(0.5);
}

export function handleSummary(data) {
  return { "relatorios/k6-resumo.json": JSON.stringify(data, null, 2) };
}
