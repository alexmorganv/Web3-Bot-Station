const assert = require('assert');
const { createLogger } = require('../src/logger');

(function loggerDoesNotCrash() {
  const log = createLogger('test');

  log.log('hello');
  log.warn('warn');
  log.error('error');

  assert.ok(true, 'logger should not throw');
  console.log('loggerDoesNotCrash passed');
})();
