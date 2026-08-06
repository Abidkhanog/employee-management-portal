# Employee Management System

A full-stack Employee Management System built to practice Docker, Docker
Compose, GitHub workflows, and CI/CD, using a realistic three-tier
architecture.

## Tech Stack

| Layer          | Technology                                      |
|----------------|--------------------------------------------------|
| Frontend       | React, Vite, Axios, React Router DOM             |
| Backend        | Node.js, Express.js, mysql2, dotenv, cors        |
| Database       | MySQL 8                                          |
| Web server     | Nginx (serves the built frontend in Docker)      |
| Containers     | Docker, Docker Compose                           |
| CI/CD          | GitHub Actions                                   |

## Features

- Full CRUD on employee records (name, email, department, salary)
- Dashboard with headcount, payroll totals, and department breakdown
- Search across name / email / department
- Client- and server-side validation with clear error messages
- Loading states and error handling throughout the UI

## Project Structure

employee-management/
├── backend/ # Express REST API
├── frontend/ # React + Vite SPA
├── mysql/ # Database init script
├── docker-compose.yml
└── .env.example


## Running Locally (without Docker)

**Backend**
```bash
cd backend
npm install
cp .env.example .env      # edit DB credentials
npm run dev                # http://localhost:5000
```

**Database**
```bash
mysql -u root -p < mysql/init.sql
```

**Frontend**
```bash
cd frontend
npm install
cp .env.example .env      # points at http://localhost:5000 by default
npm run dev                # http://localhost:5173
```

## Running with Docker Compose

```bash
cp .env.example .env       # edit MYSQL_ROOT_PASSWORD, ports, etc.
docker compose up --build
```

This starts three containers on a shared bridge network:

- `mysql` — MySQL 8 with a persisted named volume and seeded sample data
- `backend` — Express API, published on `BACKEND_PORT` (default `5000`)
- `frontend` — Nginx serving the production React build, published on
  `FRONTEND_PORT` (default `80`)

Check status:
```bash
docker compose ps
curl http://localhost:5000/health
```

> **Note:** `VITE_API_URL` is baked into the frontend at *build* time
> (Vite env vars aren't read at runtime). If you change `BACKEND_PORT`
> or `VITE_API_URL` in `.env`, rebuild the frontend explicitly:
> `docker compose up -d --build frontend`.

## API Endpoints

| Method | Endpoint          | Description            |
|--------|-------------------|-------------------------|
| GET    | `/employees`      | List employees (supports `?search=`) |
| GET    | `/employees/:id`  | Get one employee       |
| POST   | `/employees`      | Create an employee     |
| PUT    | `/employees/:id`  | Update an employee     |
| DELETE | `/employees/:id`  | Delete an employee     |
| GET    | `/health`         | Health check            |

## Environment Files

There are three separate `.env.example` files, each for a different context:

- `/.env.example` — used by `docker-compose.yml` (ports, DB root password)
- `/backend/.env.example` — used when running the backend outside Docker
- `/frontend/.env.example` — used when running the frontend outside Docker

Copy each to `.env` in the same folder and fill in real values. None of
the `.env` files are committed to version control.

Author : Abidkhanog
