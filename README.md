# Triorel Technologies Private Limited - Corporate Website

Welcome to the Triorel Technologies corporate website repository. This is an enterprise-grade, highly scalable, and secure full-stack application built for a modern IT services company.

## Technology Stack

### Frontend
- **Framework:** React.js 17.0.2 with CRACO
- **Language:** TypeScript
- **Styling:** Material UI (MUI) v5
- **State Management:** Redux Toolkit
- **Routing:** React Router v5
- **Forms & Validation:** React Hook Form + Yup
- **Animations:** Framer Motion

### Backend
- **Runtime:** Node.js 18.20.8
- **Framework:** Express.js
- **Architecture:** Modular Monolith (Controller -> Service -> Repository)
- **Validation:** Joi
- **Database ORM:** Prisma
- **Database:** PostgreSQL

### DevOps
- **Containerization:** Docker & Docker Compose
- **Web Server / Reverse Proxy:** NGINX
- **CI/CD:** GitHub Actions

## Installation Instructions

### Prerequisites
- Node.js >= 18.20
- npm >= 9
- Docker and Docker Compose (optional for full-stack local dev)

### Option 1: Docker (Recommended)
This approach works equally well on Windows, macOS, and Linux.

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Build and start the containers:
   ```bash
   docker-compose up --build
   ```
3. The frontend will be available at `http://localhost`, and the API at `http://localhost/api/v1`.

### Option 2: Local Development (Manual)

#### Windows
1. Install PostgreSQL and create a database named `triorel`.
2. Backend Setup:
   ```cmd
   cd backend
   npm install
   copy .env.example .env
   npx prisma generate
   npx prisma db push
   npm run dev &
   ```
3. Frontend Setup (in a new terminal):
   ```cmd
   cd frontend
   npm install --legacy-peer-deps
   npm start &
   ```

#### macOS / Linux
1. Start a local PostgreSQL instance or run the db container:
   ```bash
   docker-compose up -d postgres
   ```
2. Backend Setup:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npx prisma generate
   npx prisma db push
   npm run dev &
   ```
3. Frontend Setup (in a new terminal):
   ```bash
   cd frontend
   npm install --legacy-peer-deps
   npm start &
   ```

## Documentation
- [Architecture Guide](./docs/ARCHITECTURE.md)
- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Database Design](./docs/DATABASE_DESIGN.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [Branding Guidelines](./docs/BRANDING.md)
- [Contributing](./docs/CONTRIBUTING.md)
