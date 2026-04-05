FROM python:3.12-slim

RUN useradd -m -s /bin/bash runner
WORKDIR /app

COPY runner.py .

USER runner
EXPOSE 8080

CMD ["python", "runner.py"]
