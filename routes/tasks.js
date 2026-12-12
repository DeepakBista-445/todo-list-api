import { Router } from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';

const router = Router();

function sendNotFound(res, id) {
  return res.status(404).json({
    error: `No task found with id ${id}`
  });
}

function isValidTaskId(id) {
  return mongoose.isValidObjectId(id);
}

// 1. READ ALL TASKS
router.get('/', async (req, res) => {
  const filter = {};

  if (req.query.completed !== undefined) {
    if (!['true', 'false'].includes(req.query.completed)) {
      return res.status(400).json({
        error: 'The completed query parameter must be true or false'
      });
    }

    filter.isCompleted = req.query.completed === 'true';
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });

  res.status(200).json(tasks);
});

// 2. READ ONE TASK
router.get('/:id', async (req, res) => {
  const { id } = req.params;

  if (!isValidTaskId(id)) {
    return sendNotFound(res, id);
  }

  const task = await Task.findById(id);

  if (!task) {
    return sendNotFound(res, id);
  }

  res.status(200).json(task);
});

// 3. CREATE TASK
router.post('/', async (req, res) => {
  const { title, description, isCompleted, dueDate } = req.body ?? {};

  const task = await Task.create({
    title,
    description,
    isCompleted,
    dueDate
  });

  res.status(201)
    .location(`/api/tasks/${task.id}`)
    .json(task);
});

// 4. UPDATE TASK
router.patch('/:id', async (req, res) => {
  const { id } = req.params;

  if (!isValidTaskId(id)) {
    return sendNotFound(res, id);
  }

  const allowedFields = [
    'title',
    'description',
    'isCompleted',
    'dueDate'
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (Object.hasOwn(req.body ?? {}, field)) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      error: 'Provide at least one valid field to update'
    });
  }

  const task = await Task.findByIdAndUpdate(id, updates, {
    returnDocument: 'after',
    runValidators: true
  });

  if (!task) {
    return sendNotFound(res, id);
  }

  res.status(200).json(task);
});

// 5. DELETE TASK
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!isValidTaskId(id)) {
    return sendNotFound(res, id);
  }

  const task = await Task.findByIdAndDelete(id);

  if (!task) {
    return sendNotFound(res, id);
  }

  res.status(204).end();
});

export default router;
