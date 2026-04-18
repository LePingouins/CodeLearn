FROM debian:12-slim
RUN apt-get update && apt-get upgrade -y --no-install-recommends \
    && apt-get install -y --no-install-recommends g++ nodejs \
    && rm -rf /var/lib/apt/lists/*
RUN useradd -m runner

WORKDIR /app
COPY --chown=runner:runner runner.js .

USER runner
EXPOSE 8080

CMD ["node", "runner.js"]
