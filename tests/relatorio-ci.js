// Gera um resumo em Markdown dos relatórios JUnit (usado no resumo do GitHub Actions)
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "relatorios");
const arquivos = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith("junit.xml")) : [];
const linhas = ["## Resultado dos testes do MedAgenda", "", "| Relatório | Casos | Falhas | Ignorados |", "|---|---|---|---|"];
for (const f of arquivos) {
  const xml = fs.readFileSync(path.join(dir, f), "utf8");
  const m = xml.match(/<testsuites[^>]*tests="(\d+)"[^>]*failures="(\d+)"[^>]*/) || [];
  const ign = (xml.match(/<skipped/g) || []).length;
  linhas.push(`| ${f.replace("-junit.xml", "")} | ${m[1] || "?"} | ${m[2] || "?"} | ${ign} |`);
}
const k6 = path.join(dir, "k6-resumo.json");
if (fs.existsSync(k6)) {
  const r = JSON.parse(fs.readFileSync(k6, "utf8")).metrics;
  const p95 = r.http_req_duration && r.http_req_duration.values["p(95)"];
  linhas.push("", `**k6 (RNF03):** p95 = ${p95 ? p95.toFixed(1) : "?"} ms · erros = ${((r.http_req_failed.values.rate || 0) * 100).toFixed(2)}%`);
}
console.log(linhas.join("\n"));
