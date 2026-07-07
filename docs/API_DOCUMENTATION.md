# API Documentation

The backend exposes a RESTful API with JSON responses.

## Base URL
`/api/v1`

## Authentication
Most endpoints require a Bearer token in the Authorization header.
`Authorization: Bearer <JWT_TOKEN>`

## Endpoints

### Auth
- `POST /auth/register` - Register a new admin/user.
- `POST /auth/login` - Login and receive JWT.

### Leads
- `POST /leads` - Submit a contact/consultation request.
- `GET /leads` - (Admin) List all leads.

### Blog
- `GET /posts` - List blog posts.
- `GET /posts/:id` - Get a single post.
- `POST /posts` - (Admin) Create a post.

### Standard Response Format
```json
{
  "success": true,
  "data": {},
  "message": "Operation successful"
}
```

Detailed Swagger/OpenAPI documentation is available at `/api/v1/docs` when the backend is running.
