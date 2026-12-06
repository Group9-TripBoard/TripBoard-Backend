
import { z } from 'zod';

// Set expected contribution
export const setExpectedContributionSchema = z.object({
    expectedContribution: z.number().positive(
        'Expected contribution must be greater than zero'
    )
});

// Record a contribution
export const createContributionSchema = z.object({
    tripMemberId: z.string().optional(),
    amount: z.number().positive(
        'Contribution amount must be greater than zero'
    ),
    contributedAt: z.string().datetime().optional(),
    notes: z.string().trim().max(1000).optional().nullable()
});

// Update a contribution record
export const updateContributionSchema = z.object({
    amount: z.number().positive(
        'Contribution amount must be greater than zero'
    ).optional(),
    contributedAt: z.string().datetime().optional(),
    notes: z.string().trim().max(1000).optional().nullable()
}).refine(
    (data) => Object.keys(data).length > 0,
    {
        message: 'At least one field must be provided for update'
    }
);
