# MERN Todo App

A simple full stack Todo application built using MERN Stack.

## Tech Stack

### Frontend

- React
- Axios
- Vite

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

---

# Features

- Create Todo
- View Todos
- Mark Todo as Complete/Incomplete
- Delete Todo
- Edit Todo
- Full Stack Integration

---

# Project Structure

mern-todo-app/
│
├── backend/
│
├── frontend/
│
└── README.md

---

# Backend Setup

## Step 1

Move to backend folder:

```bash
cd backend
```

## Step 2

Install dependencies:

npm install

## Step 3

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
```

## Step 4

Start backend server:

```bash
npx nodemon server.js
```

Backend runs on:

```text
http://localhost:8000
```

---

# Frontend Setup

## Step 1

Move to frontend folder:

```bash
cd frontend
```

## Step 2

Install dependencies:

```bash
npm install
```

## Step 3

Start frontend:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# API Endpoints

## GET Todos

```text
GET /api/todos
```

## Create Todo

```text
POST /api/todos
```

## Update Todo

```text
PUT /api/todos/:id
```

## Delete Todo

```text
DELETE /api/todos/:id
```

---

# MongoDB Setup

- Create MongoDB Atlas account
- Create cluster
- Create database user
- Add IP access
- Get connection string
- Add connection string inside `.env`

---

# How To Run Project

## Start Backend

```bash
cd backend
npx nodemon server.js
```

## Start Frontend

```bash
cd frontend
npm run dev
```

---

# Author

Rakesh Jakkula
