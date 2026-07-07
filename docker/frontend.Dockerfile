# -----------------------------------------------------
# Frontend Dockerfile for Triorel Technologies
# -----------------------------------------------------
FROM node:18.20.8-alpine AS builder

WORKDIR /app

# Accept build arguments
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy the rest of the application
COPY . .

# Build for production
RUN npm run build

# -----------------------------------------------------
# Production environment using NGINX
# -----------------------------------------------------
FROM nginx:alpine

# Copy built assets to NGINX HTML folder
COPY --from=builder /app/build /usr/share/nginx/html

# Copy custom NGINX configuration
COPY ../nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
