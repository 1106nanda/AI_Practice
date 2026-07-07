# Deployment Guide

## Infrastructure
The recommended production infrastructure is Microsoft Azure:
- **Azure App Service** for container hosting (Node API & Nginx React app).
- **Azure Database for PostgreSQL**.

## Docker Configuration
The repository includes:
- `docker/frontend.Dockerfile`: Multi-stage build for React (Build with Node, Serve with Nginx).
- `docker/backend.Dockerfile`: Node.js image for Express API.
- `docker-compose.yml`: Local orchestrator.

## CI/CD Pipeline
GitHub Actions are configured in `.github/workflows/ci.yml`.
Steps:
1. Linting & Formatting.
2. Unit Tests (Frontend & Backend).
3. Docker Image Build.
4. Push to Container Registry (e.g., ACR / GHCR).

## Security Considerations
- Ensure `.env` is never committed.
- Use Azure Key Vault or GitHub Secrets for production environment variables.
- Configure CSP, CORS, and Rate Limiting in the production Nginx and Express environments.
