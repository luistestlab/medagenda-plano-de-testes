// Gera os prints dos relatórios HTML do JMeter. Uso: node prints-jmeter.cjs <pasta jmeter>
const { chromium } = require("@playwright/test");
const path = require("path");
const base = process.argv[2];
const url = (p) => "http://127.0.0.1:8765/" + p;
const alvos = [
  ["relatorios/carga/index.html", "#statisticsTable", "carga-statistics.png"],
  ["relatorios/stress/index.html", "#statisticsTable", "stress-statistics.png"],
  ["relatorios/stress/index.html", "#errorsTable", "stress-errors.png"],
  ["relatorios/stress/content/pages/OverTime.html", "#bodyActiveThreadsOverTime", "stress-active-threads.png"],
  ["relatorios/stress/content/pages/OverTime.html", "#bodyResponseTimeOverTime", "stress-response-times.png"],
  ["relatorios/stress/content/pages/OverTime.html", "#bodyResponseTimePercentilesOverTime", "stress-percentis.png"],
  ["relatorios/stress/content/pages/Throughput.html", "#bodyTotalTPS", "stress-total-tps.png"],
  ["relatorios/stress/content/pages/Throughput.html", "#bodyCodesPerSecond", "stress-codes.png"],
  ["relatorios/carga/content/pages/OverTime.html", "#bodyResponseTimeOverTime", "carga-response-times.png"],
];
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  const pg = await b.newPage({ viewport: { width: 1400, height: 900 } });
  for (const [arq, sel, saida] of alvos) {
    await pg.goto(url(arq)); await pg.waitForTimeout(3500);
    const el = pg.locator(sel).locator("xpath=ancestor::div[contains(concat(' ',@class,' '),' panel ')][1]");
    const alvo = (await el.count()) ? el.first() : pg.locator(sel).first();
    if (sel.startsWith("#body")) {
      await pg.evaluate((id) => window.$(id).collapse("show"), sel);
      await pg.waitForTimeout(3000);
    }
    await alvo.scrollIntoViewIfNeeded();
    await alvo.screenshot({ path: path.join(base, "evidencias", saida) });
    console.log("ok", saida);
  }
  await b.close();
})();
