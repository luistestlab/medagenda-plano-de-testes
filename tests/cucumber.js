module.exports = {
  default: {
    paths: ["bdd/features/**/*.feature"],
    require: ["bdd/steps/**/*.js"],
    language: "pt",
    format: ["progress", "json:relatorios/bdd.json", "html:relatorios/bdd.html", "junit:relatorios/bdd-junit.xml"],
  },
};
