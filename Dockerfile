FROM node:20-alpine AS builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install --production
COPY backend/ ./
COPY --from=builder /app/backend/public ./public

EXPOSE 5050
ENV PORT=5050
ENV NODE_ENV=production

CMD ["npm", "start"]

