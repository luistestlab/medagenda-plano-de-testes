// Baixa um PDF da API e devolve { status, tipo, texto }
const { execFileSync } = require("child_process");
const path = require("path");
const { http, token } = require("./api");

const extrairTexto = buf => execFileSync(process.execPath, [path.join(__dirname, "pdf-texto.mjs")], { input: buf }).toString("utf8");

async function baixarPdf(conta, url) {
  const t = conta.length > 40 ? conta : await token(conta);
  const r = await http().get(url).set("Authorization", `Bearer ${t}`).buffer(true).parse((res, cb) => {
    const partes = []; res.on("data", c => partes.push(c)); res.on("end", () => cb(null, Buffer.concat(partes)));
  });
  return { status: r.status, tipo: r.headers["content-type"], bytes: r.body, texto: r.status === 200 ? extrairTexto(r.body) : "" };
}

module.exports = { baixarPdf, extrairTexto };
