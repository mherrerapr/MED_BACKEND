# Medical Scheduler — Node.js + React Fullstack App

## Overview
Fullstack medical appointment scheduler built with:
- Backend: Node.js + Express + Sequelize (PostgreSQL)
- Frontend: React + Bootstrap
- Auth: JWT-based login for patients
- Architecture: Clean modular separation (controllers, services, repositories, models)

The system supports:
- Patient registration, edition, and soft status management
- Providers CRUD with specialties and profile data
- Appointment scheduling, validation (no overlap), rescheduling, and status tracking
- Secure authentication and access control
- UI with responsive layout, dark/light mode and collapsible sidebar

---

## 🗂 Backend Structure

project_root/
├── src/
│   ├── controllers/      # API layer — Express route handlers
│   ├── models/           # Sequelize models (Patient, Provider, Appointment, MedicalNote)
│   ├── repositories/     # Data access layer (raw queries and ORM ops)
│   ├── services/         # Business logic
│   ├── middlewares/      # Auth, validation handling
│   ├── routes/           # Express routers
│   ├── utils/            # DB connection, validators, helpers
│   └── index.js          # App entry point
│
├── .env.example          # Env template
├── server.js             # Starts the API server
└── package.json

---

## ⚙️ Environment Variables (.env)
Example configuration:

PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=medical_db
DB_USER=postgres
DB_PASS=postgres

JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=7d

---

## 🚀 Run Backend Locally

# 1. Install dependencies
npm install

# 2. Start PostgreSQL and ensure DB exists

# 3. Run migrations/sync automatically
npm run dev

Access API at:
http://localhost:3000/api