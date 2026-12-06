
import {
    createTask as createTaskService,
    getTripTasks as getTripTasksService,
    updateTask as updateTaskService,
    updateTaskStatus as updateTaskStatusService,
    deleteTask as deleteTaskService
} from '../services/task.service.js';

// Create a task
export const createTask = async (req, res, next) => {
    try {
        const task = await createTaskService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve trip tasks
export const getTripTasks = async (req, res, next) => {
    try {
        const tasks = await getTripTasksService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip tasks retrieved successfully',
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// Update task details
export const updateTask = async (req, res, next) => {
    try {
        const task = await updateTaskService(
            req.params.tripId,
            req.params.taskId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Update task status
export const updateTaskStatus = async (req, res, next) => {
    try {
        const task = await updateTaskStatusService(
            req.params.tripId,
            req.params.taskId,
            req.user.id,
            req.body.status
        );

        res.status(200).json({
            success: true,
            message: 'Task status updated successfully',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Delete a task
export const deleteTask = async (req, res, next) => {
    try {
        await deleteTaskService(
            req.params.tripId,
            req.params.taskId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
