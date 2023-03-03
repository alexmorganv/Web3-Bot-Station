function createLogger(prefix) {
  const tag = prefix ? `[${prefix}]` : '';

  return {
    log: (...args) => console.log(tag, ...args),
    warn: (...args) => console.warn(tag, ...args),
    error: (...args) => console.error(tag, ...args),
  };
}

module.exports = {
  createLogger,
};
