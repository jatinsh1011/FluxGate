const http = require("http");
const { getNextServer } = require("./loadBalancer");
const { startHealthChecks } = require("./healthCheck");
const metrics = require("./metrics");
const { isAllowed } = require("./rateLimiter");

const BACKENDS = [
  { host: "backend1", port: 4000, healthy: true },
  { host: "backend2", port: 4001, healthy: true },
  { host: "backend3", port: 4002, healthy: true }
];

startHealthChecks(BACKENDS);

const server = http.createServer(async (req, res) => {
  const ip = req.socket.remoteAddress;

  // 1️⃣ Rate limiting (FIRST)
  if (!(await isAllowed(ip))) {
    metrics.incErrors();
    res.writeHead(429);
    return res.end("Too Many Requests , will renew in 10 seconds");
  }

  // 2️⃣ Metrics endpoint (operator only)
  if (req.url === "/_metrics") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end(metrics.getMetrics(BACKENDS));
  }

  // 3️⃣ Normal request flow
  metrics.incRequests();
  metrics.incConnections();

  const target = getNextServer(BACKENDS);

  if (!target) {
    metrics.incErrors();
    metrics.decConnections();
    res.writeHead(503);
    return res.end("No healthy backends available");
  }

  const proxyReq = http.request(
    {
      hostname: target.host,
      port: target.port,
      path: req.url,
      method: req.method,
      headers: req.headers
    },
    proxyRes => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res);
      proxyRes.on("end", () => {
        metrics.decConnections();
      });
    }
  );

  proxyReq.on("error", () => {
    metrics.incErrors();
    metrics.decConnections();
    res.writeHead(502);
    res.end("Bad Gateway");
  });

  req.pipe(proxyReq);
});

server.listen(8080, () => {
  console.log("FluxGate running with metrics + rate limiting on port 8080");
});
