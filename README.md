# Auth · Login & Protect API

A secure REST API built with **Node.js**, **Express**, and **Supabase Auth** — sign up, log in, log out, verify **JSON Web Tokens**, guard protected routes, and document everything in **Swagger UI**.

Done as a FlyRank internship assignment.

---

## Features

- ✅ User signup & login via Supabase Auth
- ✅ JWT verification + protected routes (Bearer token)
- ✅ Public vs protected endpoints
- ✅ Interactive Swagger UI documentation at `/docs`
- ✅ Clean, layered project structure (config / middleware / controllers / routes)

---

## Tech Stack

| Layer   | Tool                                   |
| ------- | -------------------------------------- |
| Runtime | Node.js (ES Modules)                   |
| Server  | Express                                |
| Auth    | Supabase Auth (JWT)                    |
| Docs    | Swagger UI + OpenAPI 3.0 (`openapi.json`) |

---

## Project Structure

```
.
├── index.js                      # Entry point — only starts the server
└── src/
    ├── app.js                    # Express app: wires middleware + routes + Swagger
    ├── openapi.json              # OpenAPI 3.0 spec (Swagger UI reads this)
    ├── config/
    │   └── supabase.js           # Supabase client instance
    ├── middleware/
    │   └── authenticate.js       # Auth middleware (reads Bearer token, verifies JWT)
    ├── controllers/
    │   ├── auth.controller.js    # signup / login / logout logic
    │   ├── public.controller.js  # public endpoints
    │   └── protected.controller.js  # profile / dashboard (requires auth)
    └── routes/
        ├── auth.routes.js        # /auth/* routes
        ├── public.routes.js      # /public/* routes
        └── protected.routes.js   # /protected/* routes (all behind authenticate)
```

---

## Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- A [Supabase](https://supabase.com/) project

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

```
SUPABASE_URL=your_project_url
SUPABASE_KEY=your_anon_key
PORT=3000
```

### 4. Run the server

```bash
npm run dev    # development (auto-reload)
npm start      # production
```

---

## API Endpoints

| Method | Endpoint               | Auth     | Description                       |
| ------ | ---------------------- | -------- | --------------------------------- |
| GET    | `/`                    | Public   | Welcome message                   |
| POST   | `/auth/signup`         | Public   | Create a new account              |
| POST   | `/auth/login`          | Public   | Log in, returns a JWT session     |
| POST   | `/auth/logout`         | **JWT**  | Log out the current user          |
| GET    | `/public/info`         | Public   | Public info for everyone          |
| GET    | `/protected/profile`   | **JWT**  | Return the authenticated profile  |
| GET    | `/protected/dashboard` | **JWT**  | Return the authenticated dashboard|

### Example: Sign up

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securePassword123"}'
```

### Example: Log in (get your JWT)

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securePassword123"}'
```

Grab `data.session.access_token` from the response.

### Example: Access a protected route

```bash
curl http://localhost:3000/protected/profile \
  -H "Authorization: Bearer <YOUR_ACCESS_TOKEN>"
```

---

## Interactive API Docs (Swagger UI)

Run the server, then open:

```
http://localhost:3000/docs
```

1. Log in (or sign up) using the Swagger UI, and copy `data.session.access_token`.
2. Click **Authorize** (top-right) and paste the token into the `Value` field (prefix `Bearer ` is added for you).
3. Now you can call any protected endpoint directly from the docs.

The spec lives in [`src/openapi.json`](src/openapi.json) and is fully declarative — edit it to add or change endpoints.
