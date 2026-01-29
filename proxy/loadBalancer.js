let index = 0;

function getNextServer(backends) {
  const healthy = backends.filter(b => b.healthy);

  if (healthy.length === 0) return null;

  const server = healthy[index % healthy.length];
  index++;
  return server;
}

module.exports = { getNextServer };
