const http = require("http");

function startHealthChecks(backends, interval = 5000) {
  setInterval(() => {
    backends.forEach(backend => {
      const req = http.get(
        {
          hostname: backend.host,
          port: backend.port,
          path: "/health",
          timeout: 2000
        },
        res => {
          backend.healthy = res.statusCode === 200;
        }
      );

      req.on("error", () => {
        backend.healthy = false;
      });

      req.on("timeout", () => {
        req.destroy();
        backend.healthy = false;
      });
    });
  }, interval);
}

module.exports = { startHealthChecks };
