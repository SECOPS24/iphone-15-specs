FROM node:22-slim
WORKDIR /app
COPY server.js index.html ./
EXPOSE 3000
USER node
CMD ["node", "server.js"]
