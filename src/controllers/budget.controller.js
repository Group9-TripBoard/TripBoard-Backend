
import {
    getTripBudget as getTripBudgetService,
    createTripBudget as createTripBudgetService,
    updateTripBudget as updateTripBudgetService,
    getBudgetHistory as getBudgetHistoryService,
    createExpense as createExpenseService,
    getTripExpenses as getTripExpensesService,
    updateExpense as updateExpenseService,
    deleteExpense as deleteExpenseService
} from '../services/budget.service.js';

// Create a trip budget
export const createTripBudget = async (req, res, next) => {
    try {
        const budget = await createTripBudgetService(
            req.params.tripId,
            req.user.id,
            req.body.totalBudget,
            req.body.currency
        );

        res.status(201).json({
            success: true,
            message: 'Trip budget created successfully',
            data: budget
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve trip budget
export const getTripBudget = async (req, res, next) => {
    try {
        const budget = await getTripBudgetService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip budget retrieved successfully',
            data: budget
        });
    } catch (error) {
        next(error);
    }
};

// Update trip budget
export const updateTripBudget = async (req, res, next) => {
    try {
        const budget = await updateTripBudgetService(
            req.params.tripId,
            req.user.id,
            req.body.totalBudget,
            req.body.reason
        );

        res.status(200).json({
            success: true,
            message: 'Trip budget updated successfully',
            data: budget
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve budget history
export const getBudgetHistory = async (req, res, next) => {
    try {
        const history = await getBudgetHistoryService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Budget history retrieved successfully',
            data: history
        });
    } catch (error) {
        next(error);
    }
};

// Add an expense
export const createExpense = async (req, res, next) => {
    try {
        const expense = await createExpenseService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Expense recorded successfully',
            data: expense
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve trip expenses
export const getTripExpenses = async (req, res, next) => {
    try {
        const expenses = await getTripExpensesService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip expenses retrieved successfully',
            data: expenses
        });
    } catch (error) {
        next(error);
    }
};

// Update an expense
export const updateExpense = async (req, res, next) => {
    try {
        const expense = await updateExpenseService(
            req.params.tripId,
            req.params.expenseId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Expense updated successfully',
            data: expense
        });
    } catch (error) {
        next(error);
    }
};

// Delete an expense
export const deleteExpense = async (req, res, next) => {
    try {
        await deleteExpenseService(
            req.params.tripId,
            req.params.expenseId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Expense deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
