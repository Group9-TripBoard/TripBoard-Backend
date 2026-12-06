
import { z } from 'zod';

export const createPackingItemSchema = z.object({
    name: z.string().trim().min(1, 'Item name is required').max(150),
    description: z.string().trim().max(500).optional().nullable(),
    quantity: z.number().int().min(1).default(1)
});

export const updatePackingItemSchema = z.object({
    name: z.string().trim().min(1).max(150).optional(),
    description: z.string().trim().max(500).optional().nullable(),
    quantity: z.number().int().min(1).optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    { message: 'At least one field must be provided' }
);

export const togglePackingItemSchema = z.object({
    isPacked: z.boolean()
});
