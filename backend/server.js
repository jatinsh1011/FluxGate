const http = require("http");

const PORT = process.env.PORT || 4000;

http.createServer((req, res) => {
  if (req.url === "/health") {
    return res.end("OK");
  }

  console.log(`Request received on backend ${PORT}`);
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`Response from backend on port ${PORT}\n`);
}).listen(PORT, () => {
  console.log(`Backend running on ${PORT}`);
});
