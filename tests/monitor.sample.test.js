// This is a tiny sketch file to outline how
// monitoring behavior might be exercised. It is not
// intended to be a real test suite.

const assert = require('assert');
const { loadConfig } = require('../src/config');

(function basicConfigShape() {
  const cfg = loadConfig();

  assert.ok(typeof cfg.rpcUrl === 'string');
  assert.ok(typeof cfg.pollIntervalMs === 'number');

  // This is mostly here so `npm test` has
  // something trivial to execute.
  console.log('basicConfigShape passed');
})();
