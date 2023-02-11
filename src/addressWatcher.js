const { JsonRpcProvider } = require('ethers').providers;
const { loadConfig } = require('./config');

class AddressWatcher {
  constructor(logger = console) {
    this.logger = logger;
    this.config = loadConfig();
    this.provider = new JsonRpcProvider(this.config.rpcUrl);
    this.lastBlock = null;
  }

  async tickOnce() {
    if (!this.config.watchedAddress) {
      this.logger.log('[addr] no watched address configured, skipping');
      return;
    }

    try {
      const latestBlock = await this.provider.getBlockNumber();
      const fromBlock = this.lastBlock || latestBlock - 5;

      // For now this is intentionally naive. The goal
      // is just to have a small hook for later experiments.
      const filter = {
        address: this.config.watchedAddress,
        fromBlock,
        toBlock: latestBlock,
      };

      const logs = await this.provider.getLogs(filter);
      if (logs.length > 0) {
        this.logger.log(`[addr] saw ${logs.length} log(s) for ${this.config.watchedAddress}`);
      }

      this.lastBlock = latestBlock + 1;
    } catch (err) {
      this.logger.warn('[addr] failed during log scan');
      this.logger.warn(err && err.message ? err.message : String(err));
    }
  }
}

module.exports = {
  AddressWatcher,
};
