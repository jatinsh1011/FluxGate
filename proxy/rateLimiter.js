const redis = require("./redis");

const MAX_REQUESTS = 10;
const WINDOW_SECONDS = 10;

async function isAllowed(ip) {
  const key = `rate:${ip}`;

  const count = await redis.incr(key);

  // first request → set expiry
  if (count === 1) {
    await redis.expire(key, WINDOW_SECONDS);
  }

  if (count > MAX_REQUESTS) {
    return false;
  }

  return true;
}

module.exports = { isAllowed };
