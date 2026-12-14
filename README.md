# Task Management System – REST API

## Project Overview

The Task Management System is a RESTful API developed using Node.js, Express.js, and MongoDB. It helps users create, view, update, delete, and manage tasks efficiently.

The API supports task status management, priority levels, due dates, filtering, searching, sorting, and task statistics.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Postman
- Git and GitHub

## Features

- Create a new task.
- Retrieve all tasks.
- Retrieve a task using its ID.
- Update existing tasks.
- Delete tasks.
- Filter tasks by status and priority.
- Search tasks.
- Sort tasks.
- View task statistics.
- Validate task details.
- Handle errors with appropriate responses.

## Task Details

Each task contains:

| Field | Description |
|---|---|
| title | Task title (required) |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task deadline |
| createdAt | Task creation date |
| updatedAt | Last updated date |

## Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
├── controllers/
│   └── taskcontroller.js
├── middleware/
│   └── errormiddleware.js
├── models/
│   └── taskmodel.js
├── routes/
│   └── taskroutes.js
├── postman/
│   └── Task Management API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/devichitra4318-a11y/task-management-system.git
```

### 2. Open the project folder

```bash
cd task-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB value with your own MongoDB Atlas connection string. Never upload your `.env` file to GitHub.

### 5. Start the server

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

The API runs at:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

## Testing

The API endpoints are tested using Postman.

The Postman collection is available in the `postman` folder.

## Database

MongoDB Atlas is used to store task information. Mongoose is used for database connection, schema creation, and data management.

## Future Enhancements

- User authentication and authorization.
- User-specific task management.
- Task reminders and notifications.
- Dashboard for task visualization.
- Frontend integration.

## Author

Developed as a Task Management System project using Node.js, Express.js, and MongoDB.
