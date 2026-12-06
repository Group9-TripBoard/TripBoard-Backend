
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

const EXPENSE_CATEGORIES = [
    'ACCOMMODATION',
    'TRANSPORTATION',
    'FEEDING',
    'ACTIVITIES',
    'MISCELLANEOUS'
];

// Check trip membership
const getTripMembership = async (tripId, userId) => {
    const membership = await prisma.tripMember.findUnique({
        where: {
            tripId_userId: {
                tripId,
                userId
            }
        }
    });

    if (!membership) {
        throw new ApiError(404, 'Trip not found');
    }

    return membership;
};

// Check organiser/co-organiser permissions
const checkManagerPermission = (membership) => {
    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can manage the trip budget'
        );
    }
};

// Get budget by trip ID
export const getTripBudget = async (tripId, userId) => {
    await getTripMembership(tripId, userId);

    const budget = await prisma.budget.findUnique({
        where: { tripId },
        include: {
            expenses: {
                include: {
                    recordedBy: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                }
            },
            updates: {
                include: {
                    updatedBy: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                }
            }
        }
    });

    return budget;
};

// Create a trip budget
export const createTripBudget = async (
    tripId,
    userId,
    totalBudget,
    currency
) => {
    const membership = await getTripMembership(tripId, userId);

    checkManagerPermission(membership);

    const existingBudget = await prisma.budget.findUnique({
        where: { tripId }
    });

    if (existingBudget) {
        throw new ApiError(409, 'A budget already exists for this trip');
    }

    return prisma.budget.create({
        data: {
            tripId,
            totalBudget,
            currency: currency.toUpperCase()
        }
    });
};

// Update the total trip budget
export const updateTripBudget = async (
    tripId,
    userId,
    totalBudget,
    reason
) => {
    const membership = await getTripMembership(tripId, userId);

    checkManagerPermission(membership);

    const existingBudget = await prisma.budget.findUnique({
        where: { tripId }
    });

    if (!existingBudget) {
        throw new ApiError(404, 'Trip budget not found');
    }

    return prisma.$transaction(async (tx) => {
        const updatedBudget = await tx.budget.update({
            where: { tripId },
            data: { totalBudget }
        });

        await tx.budgetUpdate.create({
            data: {
                budgetId: existingBudget.id,
                previousAmount: existingBudget.totalBudget,
                newAmount: totalBudget,
                reason,
                updatedById: userId
            }
        });

        return updatedBudget;
    });
};

// Get budget update history
export const getBudgetHistory = async (tripId, userId) => {
    await getTripMembership(tripId, userId);

    const budget = await prisma.budget.findUnique({
        where: { tripId },
        select: { id: true }
    });

    if (!budget) {
        throw new ApiError(404, 'Trip budget not found');
    }

    return prisma.budgetUpdate.findMany({
        where: { budgetId: budget.id },
        include: {
            updatedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};

// Add an expense
export const createExpense = async (
    tripId,
    userId,
    expenseData
) => {
    await getTripMembership(tripId, userId);

    if (!EXPENSE_CATEGORIES.includes(expenseData.category)) {
        throw new ApiError(400, 'Invalid expense category');
    }

    const budget = await prisma.budget.findUnique({
        where: { tripId }
    });

    if (!budget) {
        throw new ApiError(404, 'Trip budget not found');
    }

    return prisma.expense.create({
        data: {
            budgetId: budget.id,
            title: expenseData.title,
            description: expenseData.description,
            category: expenseData.category,
            estimatedAmount: expenseData.estimatedAmount,
            actualAmount: expenseData.actualAmount,
            recordedById: userId
        },
        include: {
            recordedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Get all expenses for a trip
export const getTripExpenses = async (tripId, userId) => {
    await getTripMembership(tripId, userId);

    const budget = await prisma.budget.findUnique({
        where: { tripId }
    });

    if (!budget) {
        throw new ApiError(404, 'Trip budget not found');
    }

    return prisma.expense.findMany({
        where: { budgetId: budget.id },
        include: {
            recordedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};

// Update an expense
export const updateExpense = async (
    tripId,
    expenseId,
    userId,
    expenseData
) => {
    const membership = await getTripMembership(tripId, userId);

    const budget = await prisma.budget.findUnique({
        where: { tripId }
    });

    if (!budget) {
        throw new ApiError(404, 'Trip budget not found');
    }

    const expense = await prisma.expense.findFirst({
        where: {
            id: expenseId,
            budgetId: budget.id
        }
    });

    if (!expense) {
        throw new ApiError(404, 'Expense not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && expense.recordedById !== userId) {
        throw new ApiError(
            403,
            'You can only update expenses you recorded'
        );
    }

    if (
        expenseData.category &&
        !EXPENSE_CATEGORIES.includes(expenseData.category)
    ) {
        throw new ApiError(400, 'Invalid expense category');
    }

    return prisma.expense.update({
        where: { id: expenseId },
        data: expenseData,
        include: {
            recordedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Delete an expense
export const deleteExpense = async (
    tripId,
    expenseId,
    userId
) => {
    const membership = await getTripMembership(tripId, userId);

    const budget = await prisma.budget.findUnique({
        where: { tripId }
    });

    if (!budget) {
        throw new ApiError(404, 'Trip budget not found');
    }

    const expense = await prisma.expense.findFirst({
        where: {
            id: expenseId,
            budgetId: budget.id
        }
    });

    if (!expense) {
        throw new ApiError(404, 'Expense not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && expense.recordedById !== userId) {
        throw new ApiError(
            403,
            'You can only delete expenses you recorded'
        );
    }

    await prisma.expense.delete({
        where: { id: expenseId }
    });
};
