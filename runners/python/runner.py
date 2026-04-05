"""Python code execution runner with sandboxing."""
import json
import subprocess
import tempfile
import os
from http.server import HTTPServer, BaseHTTPRequestHandler

TIMEOUT = 10  # seconds
MAX_OUTPUT = 10000  # chars


class RunHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/run":
            self.send_response(404)
            self.end_headers()
            return

        content_length = int(self.headers.get("Content-Length", 0))
        if content_length > 50000:
            self._respond(400, {"error": "Code too large"})
            return

        body = json.loads(self.rfile.read(content_length))
        code = body.get("code", "")

        if not code.strip():
            self._respond(400, {"error": "No code provided"})
            return

        result = self._execute(code)
        self._respond(200, result)

    def do_GET(self):
        if self.path == "/health":
            self._respond(200, {"status": "ok", "language": "python"})
        else:
            self.send_response(404)
            self.end_headers()

    def _execute(self, code: str) -> dict:
        try:
            with tempfile.NamedTemporaryFile(
                mode="w", suffix=".py", delete=False, dir="/tmp"
            ) as f:
                f.write(code)
                filepath = f.name

            result = subprocess.run(
                ["python", filepath],
                capture_output=True,
                text=True,
                timeout=TIMEOUT,
                cwd="/tmp",
                env={
                    "PATH": "/usr/local/bin:/usr/bin:/bin",
                    "HOME": "/tmp",
                    "PYTHONDONTWRITEBYTECODE": "1",
                },
            )

            os.unlink(filepath)

            output = result.stdout[:MAX_OUTPUT]
            error = result.stderr[:MAX_OUTPUT] if result.returncode != 0 else ""

            return {
                "output": output,
                "error": error,
                "exitCode": result.returncode,
            }
        except subprocess.TimeoutExpired:
            return {
                "output": "",
                "error": f"Execution timed out ({TIMEOUT}s limit)",
                "exitCode": -1,
            }
        except Exception as e:
            return {
                "output": "",
                "error": str(e),
                "exitCode": -1,
            }

    def _respond(self, status: int, data: dict):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def log_message(self, format, *args):
        pass  # Suppress logs


if __name__ == "__main__":
    server = HTTPServer(("0.0.0.0", 8080), RunHandler)
    print("Python runner listening on :8080")
    server.serve_forever()
