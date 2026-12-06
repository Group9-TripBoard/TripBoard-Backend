
import { z } from 'zod';

const bookingFields = {
    title: z.string().trim().min(1).max(150),
    type: z.enum([
        'ACCOMMODATION',
        'TRANSPORTATION',
        'OTHER'
    ]),
    provider: z.string().trim().max(150).optional().nullable(),
    bookingReference: z.string().trim().max(150).optional().nullable(),
    bookingDate: z.string().datetime().optional().nullable(),
    confirmationUrl: z.string().url().optional().nullable(),
    notes: z.string().trim().max(2000).optional().nullable()
};

// Create booking
export const createBookingSchema = z.object({
    title: bookingFields.title,
    type: bookingFields.type,
    provider: bookingFields.provider,
    bookingReference: bookingFields.bookingReference,
    bookingDate: bookingFields.bookingDate,
    confirmationUrl: bookingFields.confirmationUrl,
    notes: bookingFields.notes
});

// Update booking
export const updateBookingSchema = z.object({
    title: bookingFields.title.optional(),
    type: bookingFields.type.optional(),
    provider: bookingFields.provider,
    bookingReference: bookingFields.bookingReference,
    bookingDate: bookingFields.bookingDate,
    confirmationUrl: bookingFields.confirmationUrl,
    notes: bookingFields.notes
}).refine(
    (data) => Object.keys(data).length > 0,
    {
        message: 'At least one field must be provided for update'
    }
);
