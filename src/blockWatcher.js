const { JsonRpcProvider } = require("ethers").providers;
const { createLogger } = require("./logger");
const { loadConfig } = require('./config');

class BlockWatcher {
  constructor(logger = createLogger("block")) {
    this.logger = logger;
    this.config = loadConfig();
    this.provider = new JsonRpcProvider(this.config.rpcUrl);
    this._timer = null;
  }

  async tickOnce() {
    try {
      const blockNumber = await this.provider.getBlockNumber();
      this.logger.log(`[block] current block: ${blockNumber}`);
    } catch (err) {
      this.logger.warn('[block] failed to fetch block number');
      this.logger.warn(err && err.message ? err.message : String(err));
    }
  }

  start() {
    if (this._timer) return;

    this.logger.log('[block] starting watcher');
    this._timer = setInterval(() => {
      this.tickOnce();
    }, this.config.pollIntervalMs);
  }

  stop() {
    if (!this._timer) return;

    clearInterval(this._timer);
    this._timer = null;
    this.logger.log('[block] stopped watcher');
  }
}

module.exports = {
  BlockWatcher,
};
