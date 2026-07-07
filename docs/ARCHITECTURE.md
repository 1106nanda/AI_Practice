# Architecture Design

## 1. High-Level Architecture Diagram
The application follows a standard 3-tier architecture:
- **Presentation Layer:** React SPA served via NGINX.
- **Application Layer:** Node.js / Express API.
- **Data Layer:** PostgreSQL database.

```mermaid
graph TD
    Client[Web Browser] --> NGINX[NGINX Reverse Proxy]
    NGINX --> Frontend[React SPA]
    NGINX --> API[Node.js Express Backend]
    API --> DB[(PostgreSQL Database)]
```

## 2. Component Diagram
- **Frontend:** Feature-based React application utilizing Redux for global state.
- **Backend:** Modular monolith. Features are grouped into domains (e.g., Auth, Users, Leads, Blog).

```mermaid
graph LR
    subgraph Frontend
    Router --> Features
    Features --> Redux[Redux Store]
    Features --> APIClient[Axios Client]
    end

    subgraph Backend
    APIClient --> Express[Express App]
    Express --> Routes
    Routes --> Controllers
    Controllers --> Services
    Services --> Prisma[Prisma ORM]
    Prisma --> DB[(PostgreSQL)]
    end
```

## 3. Technology Selection & Trade-offs
- **React 17 with CRACO:** Provides stability and flexibility to override Webpack config without ejecting.
- **Prisma + PostgreSQL:** Prisma provides excellent type safety with TypeScript, and Postgres is a robust, ACID-compliant database.
- **JWT Auth:** Stateless authentication, ideal for scalability and future OAuth integrations.

## 4. Scalability Implications
- The stateless backend allows for horizontal scaling behind a load balancer.
- PostgreSQL can be scaled vertically, and later horizontally using read replicas.
- CDN (Azure Front Door / Cloudflare) can be added for serving static assets.
