FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine
RUN apk upgrade --no-cache
RUN apk add --no-cache nodejs
RUN adduser -D runner

WORKDIR /app
COPY --chown=runner:runner runner.js .

USER runner
EXPOSE 8080

CMD ["node", "runner.js"]
