# Stage 1: Budowanie zależności
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx prisma generate

# Stage 2: Obraz produkcyjny
FROM node:22-alpine
WORKDIR /app

# 1. Kopiujemy niezbędne pliki
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/src ./src
COPY --from=builder /app/prisma ./prisma
COPY server.js .

# 2. KLUCZOWY KROK: Tworzymy strukturę folderów dla uploadu
RUN mkdir -p uploads/avatars

EXPOSE 5000
CMD ["node", "server.js"]