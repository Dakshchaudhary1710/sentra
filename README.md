# Sentra — Uptime Monitoring & Observability Platform

**Monitor. Detect. Investigate. Recover.**

Sentra is a full-stack uptime monitoring and observability platform designed to monitor websites and APIs, detect downtime, track response times, and manage incidents through a centralized dashboard.

## Overview

Sentra aims to provide reliable endpoint monitoring, real-time operational insights, and historical uptime analytics through a clean, developer-focused interface.

## Features

- [x] Dashboard UI and navigation
- [ ] Website and API endpoint monitoring
- [ ] Automated health checks
- [ ] Response-time tracking
- [ ] Uptime analytics and historical reports
- [ ] Incident detection and management
- [ ] Email notifications
- [ ] Real-time dashboard updates
- [ ] Public status pages
- [ ] User authentication

## Tech Stack

**Frontend**

- React
- TypeScript
- Vite
- CSS

**Backend**

- Node.js
- Express.js
- TypeScript

**Database**

- MongoDB

**Background Processing**

- Redis
- BullMQ

**Real-time Communication**

- Socket.IO

**Deployment**

- Docker

## Architecture

The platform is planned around the following workflow:

1. Users register and add websites or API endpoints.
2. Monitoring jobs are scheduled for configured intervals.
3. Background workers perform health checks.
4. Results are stored and used to calculate uptime and response times.
5. Failures trigger incidents and notifications.
6. Dashboard updates provide operational visibility.

## Project Structure

```text
sentra/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── types/
│   │   └── App.tsx
│   └── package.json
│
└── backend/
    └── (planned)
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone YOUR_REPOSITORY_URL
cd sentra
cd frontend
npm install
npm run dev
```

## Development Roadmap

- [x] Initial project setup
- [x] Frontend foundation
- [ ] Dashboard implementation
- [ ] Monitor management
- [ ] Backend and database integration
- [ ] Automated monitoring engine
- [ ] Background job processing
- [ ] Incident management and notifications
- [ ] Real-time updates and analytics
- [ ] Docker and deployment

## Project Status

Currently under active development. Features and architecture are being implemented incrementally.

## License

To be decided.
