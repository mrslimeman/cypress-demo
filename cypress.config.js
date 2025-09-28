const { defineConfig } = require("cypress");
const fs = require('fs')


module.exports = defineConfig({
  e2e: {

    retries: 5,
    video: true,              // เปิดบันทึกวิดีโอเวลา run
    videoCompression: 32,     // หรือ false ถ้าไม่อยากบีบอัด
    watchForFileChanges: true,


    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
