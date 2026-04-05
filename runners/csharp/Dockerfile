FROM mcr.microsoft.com/dotnet/sdk:8.0

RUN apt-get update && apt-get install -y --no-install-recommends nodejs npm && rm -rf /var/lib/apt/lists/*
RUN useradd -m runner

WORKDIR /app
COPY runner.js .

USER runner
EXPOSE 8080

CMD ["node", "runner.js"]
