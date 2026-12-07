// Extrai o texto de um PDF (lido da entrada padrão) com pdf.js. Usado pelos testes de PDF.
import { createRequire } from "module";
import { pathToFileURL } from "url";
const require = createRequire(import.meta.url);
const pdfjs = await import(pathToFileURL(require.resolve("pdfjs-dist/legacy/build/pdf.mjs")).href);
const partes = [];
for await (const c of process.stdin) partes.push(c);
const doc = await pdfjs.getDocument({ data: new Uint8Array(Buffer.concat(partes)), verbosity: 0 }).promise;
let texto = "";
for (let i = 1; i <= doc.numPages; i++) {
  const c = await (await doc.getPage(i)).getTextContent();
  texto += c.items.map(x => x.str).join(" ") + "\n";
}
process.stdout.write(texto.replace(/[ \t]+/g, " "));
