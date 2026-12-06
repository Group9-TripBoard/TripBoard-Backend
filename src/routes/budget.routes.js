
import express from 'express';

import {
    createTripBudget,
    getTripBudget,
    updateTripBudget,
    getBudgetHistory,
    createExpense,
    getTripExpenses,
    updateExpense,
    deleteExpense
} from '../controllers/budget.controller.js';

import {
    createBudgetSchema,
    updateBudgetSchema,
    createExpenseSchema,
    updateExpenseSchema
} from '../validators/budget.validation.js';

import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';

const router = express.Router({ mergeParams: true });

router.use(authenticate);

// Trip budget
router.post(
    '/budget',
    validate(createBudgetSchema),
    createTripBudget
);

router.get('/budget', getTripBudget);

router.patch(
    '/budget',
    validate(updateBudgetSchema),
    updateTripBudget
);

// Budget history
router.get('/budget/history', getBudgetHistory);

// Trip expenses
router.post(
    '/expenses',
    validate(createExpenseSchema),
    createExpense
);

router.get('/expenses', getTripExpenses);

router.patch(
    '/expenses/:expenseId',
    validate(updateExpenseSchema),
    updateExpense
);

router.delete(
    '/expenses/:expenseId',
    deleteExpense
);

export default router;
