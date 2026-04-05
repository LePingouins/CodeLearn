const http = require("http");
const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const TIMEOUT = 10000; // 10s
const MAX_OUTPUT = 10000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", language: "javascript" }));
    return;
  }

  if (req.method !== "POST" || req.url !== "/run") {
    res.writeHead(404);
    res.end();
    return;
  }

  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 50000) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Code too large" }));
      req.destroy();
    }
  });

  req.on("end", () => {
    try {
      const { code } = JSON.parse(body);
      if (!code || !code.trim()) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "No code provided" }));
        return;
      }

      const filepath = path.join(os.tmpdir(), `run_${Date.now()}.js`);
      fs.writeFileSync(filepath, code);

      execFile(
        "node",
        [filepath],
        {
          timeout: TIMEOUT,
          cwd: os.tmpdir(),
          env: { PATH: "/usr/local/bin:/usr/bin:/bin", HOME: "/tmp" },
          maxBuffer: 1024 * 1024,
        },
        (error, stdout, stderr) => {
          try { fs.unlinkSync(filepath); } catch {}

          const output = (stdout || "").substring(0, MAX_OUTPUT);
          const errOutput = error
            ? (stderr || error.message || "").substring(0, MAX_OUTPUT)
            : "";

          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              output,
              error: errOutput,
              exitCode: error ? error.code || 1 : 0,
            })
          );
        }
      );
    } catch (e) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid request" }));
    }
  });
});

server.listen(8080, () => {
  console.log("JavaScript runner listening on :8080");
});
