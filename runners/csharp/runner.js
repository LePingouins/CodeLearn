const http = require("http");
const { execFile, exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const TIMEOUT = 20000;
const MAX_OUTPUT = 10000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", language: "csharp" }));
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

      const workdir = fs.mkdtempSync(path.join(os.tmpdir(), "csharp_"));

      // Create a simple console project
      exec(
        `dotnet new console --force -o "${workdir}" --no-restore`,
        { timeout: TIMEOUT },
        (initErr) => {
          if (initErr) {
            cleanup(workdir);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(
              JSON.stringify({
                output: "",
                error: "Failed to initialize C# project",
                exitCode: 1,
              })
            );
            return;
          }

          // Replace Program.cs
          const programPath = path.join(workdir, "Program.cs");
          fs.writeFileSync(programPath, code);

          // Build and run
          exec(
            `dotnet run --project "${workdir}" --no-restore`,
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
  console.log("C# runner listening on :8080");
});
