FROM eclipse-temurin:21-jdk-alpine

RUN apk add --no-cache nodejs npm
RUN adduser -D runner

WORKDIR /app
COPY runner.js .

USER runner
EXPOSE 8080

CMD ["node", "runner.js"]
