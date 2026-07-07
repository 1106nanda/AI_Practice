# Database Design

We use PostgreSQL managed by Prisma ORM.

## Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USER {
        int id PK
        string email
        string password
        string role
        datetime createdAt
    }

    LEAD {
        int id PK
        string name
        string email
        string company
        string message
        string status
        datetime createdAt
    }

    POST {
        int id PK
        string title
        string slug
        text content
        boolean published
        int authorId FK
        datetime createdAt
    }

    USER ||--o{ POST : "authors"
```

## Prisma Schema
The raw schema is located in `backend/prisma/schema.prisma`. It handles data migrations, seeding, and typescript generation.
