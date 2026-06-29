# AI Based Women Safety Monitoring System

A production-ready monorepo for a real-time, AI-powered women's safety monitoring system.

## Project Structure

This monorepo is organized as follows:

```
AI-Women-Safety-Monitoring-System/
├── client/          # Next.js 15 App (React, Tailwind, Shadcn UI)
├── server/          # Node.js + Express.js API Server (TypeScript, Socket.IO, MongoDB)
├── ai-service/      # AI Service Skeleton (Python FastAPI)
├── docs/            # Architecture & API documentation
├── .github/         # CI/CD Workflows
└── docker-compose.yml # Dev orchestration
```

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Node.js, Express.js, TypeScript, MongoDB (Mongoose), Socket.IO (Real-time updates)
- **AI Service**: Python, FastAPI
- **Database**: MongoDB
- **DevOps**: Docker, Docker Compose, GitHub Actions

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js (v18+ recommended)
- Python (v3.10+ recommended)

### Running with Docker Compose
The easiest way to run the entire system locally is using Docker Compose:

```bash
docker compose build
docker compose up
```

This will start:
- MongoDB at `mongodb://localhost:27017`
- Express API at `http://localhost:5000`
- Next.js Web App at `http://localhost:3000`
- FastAPI AI Service at `http://localhost:8000`

### Environment Variables
Each service contains a `.env.example` file. Copy this file to `.env` in the respective directory and adjust the values:
- `client/.env.local`
- `server/.env`
- `ai-service/.env`

## Architecture & Clean Design
The backend follows **Clean Architecture** principles:
- **Core (Models, Controllers, Services, Middleware, Routes)**: Separate business logic from framework details.
- **Socket.IO Integration**: Configured for real-time SOS alerts and tracking.
- **DevOps Ready**: Containers configured with multi-stage production builds.
