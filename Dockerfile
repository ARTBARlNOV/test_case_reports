FROM node:20-alpine AS frontend-build

WORKDIR /workspace/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ .
RUN npm run build

FROM node:20-alpine AS backend-build

WORKDIR /workspace/backend
COPY backend/package*.json ./
RUN npm ci
COPY backend/ .
RUN npm run build

FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY backend/package*.json ./
RUN npm ci --omit=dev

COPY --from=backend-build /workspace/backend/dist ./dist
COPY --from=frontend-build /workspace/frontend/dist ./public
COPY data ./data
RUN mkdir -p storage/reports

EXPOSE 3000

CMD ["node", "dist/main.js"]
