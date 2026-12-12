import express from 'express';

import tasksRouter from './routes/tasks.js';

import { connectToDatabase } from './db.js';

import { logger } from './middleware/logger.js';

import {
  notFound,
  errorHandler
} from './middleware/errors.js';

const app = express();

const PORT = process.env.PORT ?? 3000;

// Middleware
app.use(logger);
app.use(express.json());

// API routes
app.use('/api/tasks', tasksRouter);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Database connection
await connectToDatabase(process.env.MONGODB_URI);

// Start server
app.listen(PORT, () => {
  console.log(
    `To-Do List API running at http://localhost:${PORT}`
  );
});
