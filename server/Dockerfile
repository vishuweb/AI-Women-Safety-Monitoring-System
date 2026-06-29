# Stage 1: Build TypeScript application
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src/ ./src/

RUN npm run build

# Stage 2: Final lightweight image
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

# Copy built code from Stage 1
COPY --from=builder /app/dist ./dist

# Copy .env config template if needed (or pass through environment variables)
# COPY .env ./

EXPOSE 5000

CMD ["node", "dist/index.js"]
