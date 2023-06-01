const { BlockWatcher } = require('./blockWatcher');
const { AddressWatcher } = require('./addressWatcher');
const { createLogger } = require('./logger');

function run() {
  const mode = process.argv[2] || 'blocks';

  if (mode === 'blocks') {
    const watcher = new BlockWatcher(createLogger('cli-block'));
    watcher.start();
    return;
  }

  if (mode === 'address') {
    const watcher = new AddressWatcher(createLogger('cli-addr'));

    // NOTE: this is intentionally simple; the idea is
    // to keep the CLI very small and let scripts evolve.
    setInterval(() => watcher.tickOnce(), 10_000);
    return;
  }

  console.log('chainpulse usage:');
  console.log('  node src/cli.js blocks');
  console.log('  node src/cli.js address');
}

module.exports = {
  run,
};
