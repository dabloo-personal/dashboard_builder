# Scalable Dashboard Builder

## Overview

This project is a Proof of Concept (POC) of a scalable dashboard builder. It allows users to create dashboards, add different types of chart widgets, move and resize them, customize widget settings, and save the dashboard configuration.

The project is built with React, Node.js, Express, MongoDB, TypeScript, Zustand, and Recharts, following a clean and modular architecture.

---

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Zustand
- React Grid Layout
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Zod

### Others
- Docker
- Docker Compose

---

## Project Structure

```
scalable-dashboard-builder
│
├── frontend
├── backend
├── shared
├── docker-compose.yml
└── README.md
```

- **frontend** – React application
- **backend** – Express API
- **shared** – Common TypeScript types
- **docker-compose.yml** – Runs frontend, backend, and MongoDB together

---

# Running the Project

## Option 1: Docker (Recommended)

Clone the repository.

```bash
git clone https://github.com/dabloo-personal/dashboard_builder
```

Go to the project folder.

```bash
cd scalable-dashboard-builder
```

Start the application.

```bash
docker-compose up --build
```

After everything starts,

Frontend:

```
http://localhost:8080
```

Backend:

```
http://localhost:5000/api
```

---

## Option 2: Run Locally

### Start MongoDB

Make sure MongoDB is running locally.

```
mongodb://localhost:27017/dashboard_builder
```

### Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend will run on

```
http://localhost:5000
```

### Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on

```
http://localhost:3000
```

---

# Environment Variables

Create a `.env` file inside the backend folder.

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dashboard_builder
NODE_ENV=development
```

---

# API Endpoints

## Dashboard APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/dashboards | Create a dashboard |
| GET | /api/dashboards/:id | Get dashboard |
| PUT | /api/dashboards/:id | Update dashboard |
| DELETE | /api/dashboards/:id | Delete dashboard |

---

## Widget APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/widgets/types | Get available widget types |
| GET | /api/widgets/:id/data | Get widget chart data |

---

# Architectural Decisions (ADR)

## Why Zustand?

I chose Zustand because it is lightweight, simple to use, and requires very little boilerplate. It allows managing dashboard state efficiently without unnecessary re-renders, which is useful when users frequently drag, resize, or update widgets.

## Why Recharts?

Recharts integrates well with React and provides reusable chart components with built-in responsiveness. It made it easy to implement different chart types while keeping the code clean and maintainable.

---

# Handling Data Drift

If this dashboard receives live data in production, the incoming data may change over time. To handle this safely:

- Validate all incoming requests using Zod.
- Apply default values when required fields are missing.
- Use dynamic chart scaling instead of fixed ranges.
- Filter invalid or extreme values before rendering charts.
- Version APIs to avoid breaking existing dashboards when the data structure changes.

These steps help keep the application stable even when the incoming data changes.

