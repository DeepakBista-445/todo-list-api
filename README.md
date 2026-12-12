
# Collaborative To-Do List REST API

## Introduction

This project is a REST API for a Collaborative To-Do List application.
It is developed using Node.js, Express.js, MongoDB Atlas and Mongoose.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- VS Code REST Client

## Database Setup

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Create a database user and password.
4. Allow your IP address under Network Access.
5. Select Connect and Drivers.
6. Copy the MongoDB connection string.
7. Create a .env file in the project folder.
8. Add the MONGODB_URI and PORT variables.

## Installation

Run:

npm install

## Start the Application

Run:

npm run dev

The server runs at:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve one task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Task Model

- title: Required string, maximum 100 characters
- description: Optional string
- isCompleted: Boolean, default false
- dueDate: Optional date
- createdAt: Automatic timestamp
- updatedAt: Automatic timestamp

MongoDB automatically generates a unique ObjectId.

## Testing

Install the REST Client extension in VS Code.

Open requests.http and click Send Request above each
HTTP request to test the API.

## Error Handling

- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

## Database Persistence

Tasks are stored in MongoDB Atlas and remain available
after restarting the server.
