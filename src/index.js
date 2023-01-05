require('dotenv').config();

const { JsonRpcProvider } = require('ethers').providers;

const DEFAULT_RPC_URL = process.env.RPC_URL || 'http://localhost:8545';

function createProvider() {
  return new JsonRpcProvider(DEFAULT_RPC_URL);
}

async function main() {
  const provider = createProvider();

  console.log('[chainpulse] starting up');
  console.log(`[chainpulse] using rpc: ${DEFAULT_RPC_URL}`);

  const { BlockWatcher } = require("./blockWatcher");

  const watcher = new BlockWatcher();
  watcher.start();

  try {
    const blockNumber = await provider.getBlockNumber();
    console.log(`[chainpulse] current block: ${blockNumber}`);
  } catch (err) {
    console.warn('[chainpulse] unable to read block number yet');
    console.warn(err.message || err);
  }
}

main().catch((err) => {
  console.error('[chainpulse] fatal error');
  console.error(err);
  process.exit(1);
});

