
import { z } from 'zod';

const expenseCategories = [
    'ACCOMMODATION',
    'TRANSPORTATION',
    'FEEDING',
    'ACTIVITIES',
    'MISCELLANEOUS'
];

// Create trip budget
export const createBudgetSchema = z.object({
    totalBudget: z.number()
        .positive('Total budget must be greater than zero')
        .max(9999999999.99),
    currency: z.string()
        .trim()
        .length(3, 'Currency must be a 3-letter currency code')
        .regex(/^[A-Za-z]{3}$/, 'Invalid currency code')
});

// Update trip budget
export const updateBudgetSchema = z.object({
    totalBudget: z.number()
        .positive('Total budget must be greater than zero')
        .max(9999999999.99),
    reason: z.string()
        .trim()
        .min(5, 'Reason must contain at least 5 characters')
        .max(500)
});

// Create expense
export const createExpenseSchema = z.object({
    title: z.string()
        .trim()
        .min(2)
        .max(150),
    description: z.string()
        .trim()
        .max(1000)
        .nullable()
        .optional(),
    category: z.enum(expenseCategories),
    estimatedAmount: z.number()
        .positive('Estimated amount must be greater than zero')
        .max(9999999999.99),
    actualAmount: z.number()
        .positive('Actual amount must be greater than zero')
        .max(9999999999.99)
        .nullable()
        .optional()
});

// Update expense
export const updateExpenseSchema = z.object({
    title: z.string()
        .trim()
        .min(2)
        .max(150)
        .optional(),
    description: z.string()
        .trim()
        .max(1000)
        .nullable()
        .optional(),
    category: z.enum(expenseCategories).optional(),
    estimatedAmount: z.number()
        .positive()
        .max(9999999999.99)
        .optional(),
    actualAmount: z.number()
        .positive()
        .max(9999999999.99)
        .nullable()
        .optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    'At least one field must be provided'
);
