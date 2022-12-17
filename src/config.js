function loadConfig() {
  return {
    rpcUrl: process.env.RPC_URL || 'http://localhost:8545',
    watchedAddress: process.env.WATCHED_ADDRESS || '',
    pollIntervalMs: Number(process.env.POLL_INTERVAL_MS || 15000),
  };
}

module.exports = {
  loadConfig,
};
