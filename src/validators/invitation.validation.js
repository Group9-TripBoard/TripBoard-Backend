
import { z } from 'zod';

// Validate details supplied when creating a trip invitation
export const createInvitationSchema = z.object({
    email: z
        .string()
        .trim()
        .email('A valid email address is required')
        .max(255, 'Email address cannot exceed 255 characters'),

    role: z
        .enum(['MEMBER', 'CO_ORGANISER'])
        .default('MEMBER')
});
