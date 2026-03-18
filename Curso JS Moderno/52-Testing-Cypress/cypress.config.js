const { defineConfig } = require('cypress');

module.exports = defineConfig({
  viewportHeight: 1500,
  viewportWidth: 1200,
  e2e: {
    setupNodeEvents(on, config) {
      // implementa los listeners de eventos aquí
    },
  },
});