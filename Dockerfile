# ===== Estágio de build =====
FROM node:22-alpine AS builder

WORKDIR /app

# Copia os manifestos primeiro para aproveitar o cache de camadas do Docker.
COPY package*.json ./
RUN npm ci

COPY . .

# ===== Estágio de runtime (imagem final enxuta) =====
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copia apenas o necessário do estágio de build.
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/src ./src

# Roda como usuário não-root, por segurança.
USER node

EXPOSE 3000

CMD ["node", "src/server.js"]
