# Corporate Task Manager

![React](https://img.shields.io/badge/React-18.2-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-5.0-brightgreen.svg)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4.17-skyblue.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

Corporate Task Manager is a full-stack MERN application for organizing teams and managing tasks across a corporate workflow. It includes an admin Alpha dashboard for creating teams and tasks, plus a Beta dashboard for team-specific task review.

## Overview

- Create, update, delete, and view teams and tasks
- Assign tasks to teams with priority, status, and deadline tracking
- Filter and sort tasks by team, priority, and deadline
- Separate dashboard for team members to view assigned work
- Built with React, Express, MongoDB, and Tailwind CSS

## Screenshots

The repo includes screenshot assets in the `screenshots/` folder so the README renders nicely on GitHub.

### Alpha Dashboard

![Alpha Dashboard](screenshots/alpha-dashboard.png)

### Beta Dashboard

![Beta Dashboard](screenshots/beta-dashboard.png)

## Features

- Team management CRUD
- Task management CRUD
- Task priority, deadline, and status
- Filter, sort, and team-specific views
- API-driven frontend with React Context
- Responsive UI using Tailwind CSS

## Tech Stack

- Frontend: React, React Router, Axios, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- State: React Context API

## Project Structure

- `backend/`: Express server, API routes, controllers, models, database connection
- `frontend/`: React application, components, pages, context

## Prerequisites

- Node.js
- npm
- MongoDB local instance or MongoDB Atlas connection string

## Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
cd corporate-task-manager
```

2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Create `.env` in `backend/` with:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/task_manager
```

4. Start the backend server:

```bash
npm run dev
```

5. Install frontend dependencies and start the app:

```bash
cd ../frontend
npm install
npm start
```

6. Open `http://localhost:3000`

## Local Development

- Backend API: `http://localhost:5000`
- Frontend UI: `http://localhost:3000`

## API Endpoints

### Teams

- `GET /api/teams`
- `POST /api/teams`
- `PUT /api/teams/:id`
- `DELETE /api/teams/:id`

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Deployment

For deployment, use a cloud MongoDB connection string and update the backend `.env` file. Common hosting choices:

- Frontend: Vercel, Netlify
- Backend: Render, Railway, Heroku

## GitHub Publishing

1. Initialize Git if needed:

```bash
git init
```

2. Add files:

```bash
git add .
```

3. Commit:

```bash
git commit -m "Initial commit"
```

4. Add remote and push:

```bash
git branch -M main
git remote add origin https://github.com/your-username/your-repository-name.git
git push -u origin main
```

## Notes

- The project uses local MongoDB by default.
- Replace `<your-repository-url>` and the GitHub remote URL with your actual repository path.
- Add screenshots to the `screenshots/` folder so the visuals appear on GitHub.

## License

MIT License
