FROM python:3.12-alpine
RUN apk upgrade --no-cache

RUN adduser -D runner
WORKDIR /app

COPY --chown=runner:runner runner.py .

USER runner
EXPOSE 8080

CMD ["python", "runner.py"]
