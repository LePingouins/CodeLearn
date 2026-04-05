FROM node:20-alpine

RUN adduser -D runner
WORKDIR /app

COPY runner.js .

USER runner
EXPOSE 8080

CMD ["node", "runner.js"]
