# -----------------------------------------------------
# Backend Dockerfile for Triorel Technologies
# -----------------------------------------------------
FROM node:18.20.8-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies
RUN npm ci

# Generate prisma client
RUN npx prisma generate

# Copy the rest of the application
COPY . .

# Build TypeScript
RUN npm run build

# -----------------------------------------------------
# Production environment
# -----------------------------------------------------
FROM node:18.20.8-alpine AS runner

WORKDIR /app

# Set NODE_ENV
ENV NODE_ENV=production

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install only production dependencies
RUN npm ci --only=production

# Copy built artifacts and generated prisma client
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma

EXPOSE 5000

# Start server (run migrations before starting the application in a real prod environment)
CMD ["sh", "-c", "npx prisma db push && node dist/index.js"]
