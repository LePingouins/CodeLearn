const http = require("http");
const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const TIMEOUT = 20000; // 20s for compile + run
const MAX_OUTPUT = 10000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", language: "java" }));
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

      const workdir = fs.mkdtempSync(path.join(os.tmpdir(), "java_"));
      const filepath = path.join(workdir, "Main.java");
      fs.writeFileSync(filepath, code);

      // Compile
      execFile(
        "javac",
        [filepath],
        { timeout: TIMEOUT, cwd: workdir },
        (compileErr, _stdout, compileStderr) => {
          if (compileErr) {
            cleanup(workdir);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(
              JSON.stringify({
                output: "",
                error: (compileStderr || compileErr.message).substring(0, MAX_OUTPUT),
                exitCode: 1,
              })
            );
            return;
          }

          // Run
          execFile(
            "java",
            ["-cp", workdir, "Main"],
            {
              timeout: TIMEOUT,
              cwd: workdir,
              maxBuffer: 1024 * 1024,
            },
            (runErr, stdout, stderr) => {
              cleanup(workdir);

              const output = (stdout || "").substring(0, MAX_OUTPUT);
              const errOutput = runErr
                ? (stderr || runErr.message || "").substring(0, MAX_OUTPUT)
                : "";

              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(
                JSON.stringify({
                  output,
                  error: errOutput,
                  exitCode: runErr ? 1 : 0,
                })
              );
            }
          );
        }
      );
    } catch (e) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid request" }));
    }
  });
});

function cleanup(dir) {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch {}
}

server.listen(8080, () => {
  console.log("Java runner listening on :8080");
});
