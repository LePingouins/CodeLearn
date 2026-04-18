FROM eclipse-temurin:21-jdk-noble
RUN apt-get update && apt-get upgrade -y --no-install-recommends \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*
RUN useradd -m runner

WORKDIR /app
COPY --chown=runner:runner runner.js .

USER runner
EXPOSE 8080

CMD ["node", "runner.js"]
