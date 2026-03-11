# Task Management Web App (MERN)

Backend and frontend are fully independent apps.

## Project Structure

```text
Task Management/
  server/   # Node + Express + MongoDB API
  client/   # React + Vite UI
```

## Backend Setup (run from `server`)

1. Create env file:
- Copy `server/.env.example` to `server/.env`

2. Install dependencies:
```bash
cd server
npm install
```

3. Start backend:
```bash
npm run dev
```

Backend runs on `http://localhost:5000` by default.

## Frontend Setup (run from `client`)

1. Create env file:
- Copy `client/.env.example` to `client/.env`

2. Install dependencies:
```bash
cd client
npm install
```

3. Start frontend:
```bash
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

## Core API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/tasks?status=all|pending|completed`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/status`
- `DELETE /api/tasks/:id`
