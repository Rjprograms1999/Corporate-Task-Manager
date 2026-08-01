# Corporate Task Manager

Corporate Task Manager is a full-stack task management application built with the MERN stack. It is designed to help organizations manage teams, assign tasks, track progress, and allow team members to update their work through separate dashboards.

This project is ideal for demonstrating a practical CRUD-based web app with a clean frontend, API-driven backend, and MongoDB persistence.

## Features

- Admin/manager dashboard for creating and managing teams
- Create, update, delete, and view tasks
- Assign tasks to specific teams
- Set task priority and deadline
- Mark tasks as Pending, Completed, or Cancelled
- Filter and sort tasks by team and priority
- Team-specific dashboard for Beta users to review their assigned work
- Responsive UI styled with Tailwind CSS

## Tech Stack

- Frontend: React, React Router, Tailwind CSS, Axios
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- State Management: React Context API

## Project Structure

- backend/: Express server, routes, controllers, models, and database connection
- frontend/: React application with pages, components, and context

## Prerequisites

Before running the project locally, make sure you have:

- Node.js installed
- npm installed
- MongoDB running locally or a MongoDB Atlas connection string

## Installation and Setup

1. Clone the repository

   ```bash
   git clone <your-repository-url>
   cd corporate-task-manager
   ```

2. Backend setup

   ```bash
   cd backend
   npm install
   ```

   Create a file named `.env` inside the backend folder and add:

   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/task_manager
   ```

   If you are using MongoDB Atlas, replace the URI with your cloud connection string.

3. Start the backend server

   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`.

4. Frontend setup

   ```bash
   cd ../frontend
   npm install
   npm start
   ```

   The frontend will run on `http://localhost:3000`.

## Usage

- Open the app in your browser at `http://localhost:3000`
- Use the Alpha dashboard to create teams and tasks
- Navigate to team-specific Beta routes such as `/beta/TeamName` to view team tasks

## API Overview

The backend exposes RESTful endpoints for teams and tasks:

- `GET /api/teams`
- `POST /api/teams`
- `PUT /api/teams/:id`
- `DELETE /api/teams/:id`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Notes

- The app currently uses a local development setup with a MongoDB instance.
- For production deployment, you should add proper environment variables and deployment configuration.

## License

This project is open for learning and personal use.
