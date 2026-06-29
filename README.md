# 🌐 Personal Portfolio Website

A full-stack personal portfolio built with **HTML/CSS/JS** frontend and **Node.js + MongoDB** backend.

## Features
- ✅ Responsive hero, about, projects, contact sections
- ✅ Dynamic projects loaded from MongoDB
- ✅ Contact form with database storage
- ✅ Admin API to manage projects
- ✅ Deploy on Netlify (frontend) + Render (backend)

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend
Open `frontend/index.html` in browser or deploy to Netlify.

## API Endpoints
- GET `/api/projects` — list projects
- POST `/api/projects` — add project (admin)
- POST `/api/contact` — send message
- GET `/api/contact` — view messages (admin)
- POST `/api/auth/setup` — create admin
- POST `/api/auth/login` — admin login
