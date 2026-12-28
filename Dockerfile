FROM node:lts-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY session.js cli.js ./
USER node
ENTRYPOINT ["node", "cli.js"]
