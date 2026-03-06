# ◈ NoteVault

![Build Status](https://github.com/YOUR_USERNAME/docker-notes-app/actions/workflows/docker-build.yml/badge.svg)
![Docker Pulls](https://img.shields.io/docker/pulls/YOUR_DOCKERHUB_USERNAME/notevault-backend)
![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?logo=dotnet)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker)
![License](https://img.shields.io/badge/License-MIT-green)

> A full-stack Notes application containerized with Docker, orchestrated with Docker Compose, and deployed via GitHub Actions CI/CD.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Docker Network                     │
│                  (notevault-net)                     │
│                                                      │
│  ┌─────────────┐    ┌─────────────┐  ┌───────────┐  │
│  │  Frontend   │    │   Backend   │  │ Database  │  │
│  │  React+Vite │───▶│ ASP.NET Core│─▶│PostgreSQL │  │
│  │    Nginx    │    │   Web API   │  │  (Port    │  │
│  │  (Port 80)  │    │ (Port 8080) │  │   5432)   │  │
│  └─────────────┘    └─────────────┘  └───────────┘  │
│         │                                     │      │
│    Host: 3000                          Named Volume  │
└─────────────────────────────────────────────────────┘
```

## ✨ Features

- **Create, Read, Update, Delete** notes with color coding
- **Real-time search** across title and content
- **Persistent data** via Docker named volumes
- **Auto DB migration** on startup via EF Core
- **Health checks** on all containers
- **Multi-stage Docker builds** (lean production images)
- **CI/CD** — every push to `main` auto-builds and pushes to Docker Hub

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, Axios |
| Serving | Nginx (Alpine) |
| Backend | ASP.NET Core 8 Web API (C#) |
| ORM | Entity Framework Core 8 |
| Database | PostgreSQL 16 |
| Containerization | Docker + Docker Compose |
| CI/CD | GitHub Actions → Docker Hub |

---

## 🚀 Quick Start

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

### Run with Docker Compose (recommended)
```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/docker-notes-app.git
cd docker-notes-app

# 2. Copy environment file
cp .env.example .env

# 3. Start all services
docker compose up --build

# 4. Open browser
open http://localhost:3000
```

**That's it.** Docker handles everything — no Node.js, .NET SDK, or PostgreSQL installation needed.

### Stop the app
```bash
docker compose down          # stop containers
docker compose down -v       # stop + delete database volume
```

---

## 🔌 API Reference

Base URL: `http://localhost:8080/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/notes` | Get all notes (supports `?search=` query) |
| `GET` | `/notes/{id}` | Get single note |
| `POST` | `/notes` | Create new note |
| `PUT` | `/notes/{id}` | Update existing note |
| `DELETE` | `/notes/{id}` | Delete note |
| `GET` | `/health` | Health check endpoint |

### Example Request
```json
POST /api/notes
{
  "title": "My First Note",
  "content": "Containerization is awesome!",
  "color": "#fef9c3"
}
```

### Swagger UI
Available at `http://localhost:8080/swagger` (development mode)

---

## 📁 Project Structure

```
docker-notes-app/
├── frontend/
│   ├── src/
│   │   ├── components/       # NoteCard, NoteForm, NoteList
│   │   ├── App.jsx           # Root component + state
│   │   └── index.css         # Global styles
│   ├── nginx.conf            # SPA routing + API proxy
│   ├── Dockerfile            # Multi-stage: Node build → Nginx serve
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/      # NotesController (REST endpoints)
│   │   ├── data/             # AppDbContext + Models + DTOs
│   │   └── Program.cs        # App entry point + DI config
│   ├── Dockerfile            # Multi-stage: SDK build → Runtime serve
│   └── NotesApi.csproj
│
├── .github/
│   └── workflows/
│       └── docker-build.yml  # CI/CD — build + push to Docker Hub
│
├── docker-compose.yml        # Orchestrates all 3 services
├── .env.example              # Template for environment variables
└── README.md
```

---

## 🔒 CI/CD Pipeline

On every push to `main`, GitHub Actions:
1. Builds the **backend** Docker image (ASP.NET Core)
2. Builds the **frontend** Docker image (React + Nginx)
3. Pushes both to **Docker Hub** with `latest` + git SHA tags
4. Jobs run in **parallel** for speed

### Setting up GitHub Secrets

In your GitHub repo → Settings → Secrets → Actions:

| Secret | Value |
|--------|-------|
| `DOCKERHUB_USERNAME` | Your Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub Access Token (not password) |

---

## 🐳 Docker Highlights

- **Multi-stage builds** — SDK not included in final image
- **Non-root user** — backend runs as `appuser` for security
- **Health checks** — all services report health status
- **Dependency ordering** — backend waits for DB; frontend waits for backend
- **Named volumes** — database data persists across restarts
- **Bridge network** — services communicate by name, not IP

---

## 📝 License

MIT — feel free to use this as a portfolio project base.
