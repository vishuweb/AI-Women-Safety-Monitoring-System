# System Architecture - Aegis Shield Safety System

This document outlines the architecture, components, and data flows of the AI Based Women Safety Monitoring System.

## Component Overview

The system is organized as a production-grade monorepo containing three core services:

```mermaid
graph TD
    Client[Next.js 15 Web Console] <-->|REST API / WebSockets| Server[Node/Express Backend]
    Server <-->|Database Queries| MongoDB[(MongoDB Database)]
    Server <-->|gRPC / REST| AIService[Python FastAPI ML Service]
    AIService -.->|Future Model Loading| Models[(PyTorch / Voice stress Models)]
```

### 1. Client (`client/`)
A Next.js 15 App Router application optimized for dashboard and dispatch telemetry.
- **State management**: React Hooks & Socket.IO Client.
- **Styling**: Tailwind CSS (supporting custom glassmorphic panels and responsive grids).
- **Communication**: Polling/REST for general settings, persistent WebSockets for live location updates.

### 2. Server (`server/`)
A Node.js & Express API Server structured around Clean Architecture principles.
- **REST Engine**: Express.js router with endpoints versioned under `/api/v1/`.
- **Real-time Pipeline**: Socket.IO server orchestrating location channels and emergency alert broadcasts.
- **ODM (Data Mapper)**: Mongoose schemas modeling Users, SOS Alerts, and location traces.

### 3. AI Service (`ai-service/`)
A lightweight FastAPI service executing Python-based Machine Learning models.
- **Audio stress classifer**: Integrates with audio buffers to detect distress features (high pitch, screaming).
- **Anomaly movements detector**: Analyzes GPS coordinates and speeds to register routing anomalies.

---

## Clean Architecture Directory Structure

The backend server separates business logic from infrastructure using boundaries:

- **Config Layer**: Loads environmental variables and manages connection pools (`src/config/`).
- **Data Models (Entities)**: Defines database mappings and persistence entities (`src/core/models/`).
- **Services (Use Cases)**: Implements database queries and business calculations (`src/core/services/`).
- **Controllers (Adapters)**: Parses REST request objects and maps them to clean service functions (`src/core/controllers/`).
- **Routes (Infrastructure)**: Hooks HTTP endpoints to controller actions (`src/core/routes/`).
- **Middlewares (Interceptors)**: Security checks, role validations, and error capturing (`src/core/middlewares/`).

---

## Central Data Flows

### Realtime SOS Telemetry flow:
1. User activates **SOS Button** on frontend.
2. Web App triggers immediate WebSocket event `sos-alert` to the Express server.
3. Express server:
   - Registers an active `Alert` entity in MongoDB.
   - Sets user `isActiveSos = true` in MongoDB.
   - Broadcasts the alert payload instantly to all connected dispatch monitors and nearby guardian rooms.
4. Mobile web client feeds location updates continuously via `location-telemetry` socket channel.
5. Express server pipes updates to guardians and saves traces to a rolling time-to-live (TTL) collection (`LocationLog`).
