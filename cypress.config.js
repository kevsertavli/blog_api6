const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/**/*.feature",

    baseUrl: "http://localhost:3000", // veya uygulamanın çalıştığı adres
    video: true, // 🎥 Video kaydını aktif ettik ✅

    async setupNodeEvents(on, config) {
      // Cucumber eklentisini aktif et
      await addCucumberPreprocessorPlugin(on, config);

      // Preprocessor (ön işlemci) yapılandırması
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config;
    },
  },
});
