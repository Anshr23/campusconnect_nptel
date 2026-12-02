const app = require('../src/server');
const runTests = require('./api.test');

// Give the server 500ms to listen, then run tests and exit
setTimeout(async () => {
  try {
    await runTests();
    console.log('🎉 All automated tests completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Test suite failed:', err);
    process.exit(1);
  }
}, 800);

