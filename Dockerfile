# Enterprise Docker Container for quiz-gamification-engine-nodejs-express-v2026-130
FROM alpine:3.19
RUN apk add --no-cache bash curl ca-certificates
WORKDIR /app
COPY . /app
EXPOSE 8080
CMD ["echo", "Container active for quiz-gamification-engine-nodejs-express-v2026-130 (JavaScript / Node.js Express API)"]
