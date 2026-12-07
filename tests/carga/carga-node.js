// Versão em Node do teste de carga do RNF03, para rodar sem o k6 (mesmo perfil: 50 usuários, 60 s, pausa de 0,5 s)
const API = process.env.API_URL || "http://localhost:3000";
const VUS = Number(process.env.VUS || 50), DURACAO = Number(process.env.DURACAO || 60) * 1000;
const iso = d => d.toISOString().slice(0, 10);
const p = (arr, q) => { const s = [...arr].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.ceil(q * s.length) - 1)]; };

(async () => {
  const token = (await (await fetch(`${API}/api/auth/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "joana.lima@medagenda.dev", senha: "Secretaria@2026" }) })).json()).token;
  const auth = { headers: { authorization: `Bearer ${token}` } };
  const medicos = (await (await fetch(`${API}/api/medicos`, auth)).json()).map(m => m._id);
  const t = { horarios: [], agenda: [] }; let erros = 0, total = 0;
  const medir = async (rota, url) => {
    const ini = performance.now();
    try { const r = await fetch(url, auth); await r.arrayBuffer(); if (r.status !== 200) erros++; } catch { erros++; }
    t[rota].push(performance.now() - ini); total++;
  };
  const fim = Date.now() + DURACAO;
  const vu = async () => {
    while (Date.now() < fim) {
      const m = medicos[Math.floor(Math.random() * medicos.length)];
      const dia = new Date(Date.now() + (1 + Math.floor(Math.random() * 14)) * 864e5);
      await medir("horarios", `${API}/api/medicos/${m}/horarios?data=${iso(dia)}`);
      await medir("agenda", `${API}/api/consultas?data=${iso(new Date())}`);
      await new Promise(r => setTimeout(r, 500));
    }
  };
  await Promise.all(Array.from({ length: VUS }, vu));
  const res = {
    usuarios: VUS, duracaoSegundos: DURACAO / 1000, requisicoes: total, taxaErros: erros / total,
    horarios: { p95ms: +p(t.horarios, 0.95).toFixed(1), medianams: +p(t.horarios, 0.5).toFixed(1) },
    agenda: { p95ms: +p(t.agenda, 0.95).toFixed(1), medianams: +p(t.agenda, 0.5).toFixed(1) },
  };
  res.aprovado = res.horarios.p95ms < 800 && res.agenda.p95ms < 800 && res.taxaErros < 0.01;
  require("fs").mkdirSync("relatorios", { recursive: true });
  require("fs").writeFileSync("relatorios/carga-node.json", JSON.stringify(res, null, 2));
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.aprovado ? 0 : 1);
})();
