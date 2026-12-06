
import { z } from 'zod';

const travelMethods = [
    'FLIGHT',
    'BUS',
    'TRAIN',
    'PRIVATE_VEHICLE'
];

const tripFields = {
    name: z
        .string()
        .trim()
        .min(1, 'Trip name is required')
        .max(100, 'Trip name cannot exceed 100 characters'),

    destination: z
        .string()
        .trim()
        .min(1, 'Destination is required')
        .max(150, 'Destination cannot exceed 150 characters'),

    departureDate: z
        .iso
        .date()
        .nullable()
        .optional(),

    returnDate: z
        .iso
        .date()
        .nullable()
        .optional(),

    travelMethod: z
        .enum(travelMethods)
        .nullable()
        .optional(),

    description: z
        .string()
        .trim()
        .max(2000, 'Description cannot exceed 2000 characters')
        .nullable()
        .optional()
};

const tripObjectSchema = z.object(tripFields);

export const createTripSchema = tripObjectSchema.refine(
    (data) => {
        if (!data.departureDate || !data.returnDate) {
            return true;
        }

        return new Date(data.returnDate) >= new Date(data.departureDate);
    },
    {
        message: 'Return date cannot be earlier than departure date',
        path: ['returnDate']
    }
);

export const updateTripSchema = tripObjectSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: 'At least one field must be provided for update'
        }
    );
