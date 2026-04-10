# Task Manager App

A simple Task Manager application built with React (frontend) and Spring Boot (backend).

## Tech Stack
- **Frontend:** React + Vite + Axios
- **Backend:** Spring Boot (Java)
- **Storage:** In-memory (ArrayList) — no database required

## Project Structure

taskmanager/         ← Spring Boot backend
task-frontend/       ← React frontend

## Setup & Run

### Backend
cd taskmanager
./mvnw spring-boot:run

Runs on: http://localhost:8080

### Frontend
cd task-frontend
npm install
npm run dev

Runs on: http://localhost:5174

## API Endpoints

| Method   | Endpoint      | Description              |
|----------|---------------|--------------------------|
| GET      | /tasks        | Get all tasks            |
| POST     | /tasks        | Create a new task        |
| PATCH    | /tasks/:id    | Update task status       |
| DELETE   | /tasks/:id    | Delete a task            |

## Features
- View all tasks
- Add a new task
- Mark a task as completed
- Delete a task
- Loading and error states handled

## Assumptions & Trade-offs
- Used in-memory ArrayList instead of a database (as permitted by assignment)
- Kept UI simple and functional, focused on clean code structure
- CORS set to * for local development
- No authentication needed as per assignment scope