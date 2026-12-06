
import express from 'express';

import {
    createTask,
    getTripTasks,
    updateTask,
    updateTaskStatus,
    deleteTask
} from '../controllers/task.controller.js';

import {
    createTaskSchema,
    updateTaskSchema,
    updateTaskStatusSchema
} from '../validators/task.validation.js';

import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';

const router = express.Router({ mergeParams: true });

router.use(authenticate);

// Create a task
router.post(
    '/tasks',
    validate(createTaskSchema),
    createTask
);

// Retrieve trip tasks
router.get('/tasks', getTripTasks);

// Update task details
router.patch(
    '/tasks/:taskId',
    validate(updateTaskSchema),
    updateTask
);

// Update task status
router.patch(
    '/tasks/:taskId/status',
    validate(updateTaskStatusSchema),
    updateTaskStatus
);

// Delete a task
router.delete('/tasks/:taskId', deleteTask);

export default router;
