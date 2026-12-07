module.exports = {
  testMatch: ["<rootDir>/api/**/*.test.js"],
  testTimeout: 30000,
  maxWorkers: 1,
  reporters: [
    "default",
    ["jest-junit", { outputDirectory: "relatorios", outputName: process.env.JEST_JUNIT_OUTPUT_NAME || "api-junit.xml", suiteNameTemplate: "{filename}", classNameTemplate: "{classname}", titleTemplate: "{title}" }],
  ],
};
