
import { z } from 'zod';

const timeSchema = z
    .string()
    .regex(
        /^([01]\d|2[0-3]):[0-5]\d$/,
        'Time must be in HH:MM format'
    )
    .nullable()
    .optional();

const itineraryFields = {
    title: z
        .string()
        .trim()
        .min(1, 'Activity title is required')
        .max(150, 'Title cannot exceed 150 characters'),

    description: z
        .string()
        .trim()
        .max(2000, 'Description cannot exceed 2000 characters')
        .nullable()
        .optional(),

    date: z.iso.date(),

    startTime: timeSchema,

    endTime: timeSchema,

    location: z
        .string()
        .trim()
        .max(200, 'Location cannot exceed 200 characters')
        .nullable()
        .optional()
};

const checkTimeOrder = (data) => {
    if (data.startTime && data.endTime) {
        return data.endTime > data.startTime;
    }

    return true;
};

const timeOrderOptions = {
    message: 'End time must be later than start time',
    path: ['endTime']
};

export const createItineraryItemSchema = z
    .object(itineraryFields)
    .refine(checkTimeOrder, timeOrderOptions);

export const updateItineraryItemSchema = z
    .object(itineraryFields)
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: 'At least one field must be provided for update'
        }
    )
    .refine(checkTimeOrder, timeOrderOptions);
