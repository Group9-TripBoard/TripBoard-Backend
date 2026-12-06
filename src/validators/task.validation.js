
import { z } from 'zod';

const taskFields = {
    title: z.string().trim().min(1, 'Task title is required').max(150),
    description: z.string().trim().max(1000).optional().nullable(),
    assignedToId: z.string().optional().nullable(),
    dueDate: z.string().datetime().optional().nullable()
};

// Create task
export const createTaskSchema = z.object(taskFields);

// Update task details
export const updateTaskSchema = z.object({
    title: taskFields.title.optional(),
    description: taskFields.description,
    assignedToId: taskFields.assignedToId,
    dueDate: taskFields.dueDate
}).refine(
    (data) => Object.keys(data).length > 0,
    { message: 'At least one field must be provided' }
);

// Update task status
export const updateTaskStatusSchema = z.object({
    status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED'])
});
