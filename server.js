"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const HOST = "0.0.0.0";
const INDEX = fs.readFileSync(path.join(__dirname, "index.html"));

const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'",
};

const server = http.createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", ...HEADERS });
    return res.end();
  }
  if (url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json", ...HEADERS });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", ...HEADERS });
    return res.end(req.method === "HEAD" ? undefined : INDEX);
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...HEADERS });
  res.end("Not found");
});

server.requestTimeout = 10000;
server.listen(PORT, HOST, () => console.log(`iPhone 15 Specs listening on ${HOST}:${PORT}`));
