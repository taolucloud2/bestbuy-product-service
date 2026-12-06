# ---- Build stage: compile TypeScript to JavaScript ----
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ---- Runtime stage: only production dependencies and compiled code ----
FROM node:22-alpine AS runner
WORKDIR /app
ARG APP_VERSION=0.1.0
ENV NODE_ENV=production \
    PORT=3002 \
    APP_VERSION=$APP_VERSION
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 3002
USER node
CMD ["node", "dist/index.js"]