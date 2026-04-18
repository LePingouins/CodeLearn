FROM gcr.io/distroless/nodejs22-debian12

WORKDIR /app
COPY runner.js .

USER nonroot
EXPOSE 8080

CMD ["runner.js"]
