# AIO Cafeteria — image للنشر
FROM node:22-bookworm-slim

WORKDIR /app

# مكتبات التشغيل المطلوبة لـ better-sqlite3 لو احتاج يبني من المصدر
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

ENV NODE_ENV=production
ENV PORT=3000
ENV DB_PATH=/data/cafeteria.db
RUN mkdir -p /data
VOLUME ["/data"]

EXPOSE 3000
CMD ["node", "server.js"]
