FROM node:24-alpine
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0 DB_FILE=/data/projecthub.sqlite
WORKDIR /app
COPY package.json ./
COPY src/ ./src/
COPY public/ ./public/
RUN mkdir -p /data && chown -R node:node /data /app
USER node
EXPOSE 3000
VOLUME ["/data"]
CMD ["node", "src/main.mjs"]
