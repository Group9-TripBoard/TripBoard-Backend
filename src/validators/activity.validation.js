
import { z } from 'zod';

// Create activity suggestion
export const createActivitySchema = z.object({
    title: z.string()
        .trim()
        .min(1, 'Activity title is required')
        .max(150, 'Title cannot exceed 150 characters'),

    description: z.string()
        .trim()
        .max(2000, 'Description cannot exceed 2000 characters')
        .nullable()
        .optional(),

    location: z.string()
        .trim()
        .max(200, 'Location cannot exceed 200 characters')
        .nullable()
        .optional()
});

// Update activity suggestion
export const updateActivitySchema = z.object({
    title: z.string()
        .trim()
        .min(1, 'Activity title is required')
        .max(150, 'Title cannot exceed 150 characters')
        .optional(),

    description: z.string()
        .trim()
        .max(2000, 'Description cannot exceed 2000 characters')
        .nullable()
        .optional(),

    location: z.string()
        .trim()
        .max(200, 'Location cannot exceed 200 characters')
        .nullable()
        .optional()
}).refine(
    data => Object.keys(data).length > 0,
    {
        message: 'At least one field must be provided for update'
    }
);

// Activity vote
export const activityVoteSchema = z.object({
    vote: z.enum(['YES', 'NO'], {
        message: 'Vote must be YES or NO'
    })
});

// Activity comment
export const activityCommentSchema = z.object({
    comment: z.string()
        .trim()
        .min(1, 'Comment cannot be empty')
        .max(2000, 'Comment cannot exceed 2000 characters')
});
