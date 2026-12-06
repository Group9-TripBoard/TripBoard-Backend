
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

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
        throw new ApiError(404, 'Trip not found or you are not a member');
    }

    return membership;
};

const checkManagerPermission = (membership) => {
    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can manage trip tasks'
        );
    }
};

const validateAssignedMember = async (tripId, assignedToId) => {
    if (!assignedToId) return;

    const member = await prisma.tripMember.findFirst({
        where: {
            id: assignedToId,
            tripId
        }
    });

    if (!member) {
        throw new ApiError(
            400,
            'Assigned member does not belong to this trip'
        );
    }
};

// Create a task
export const createTask = async (tripId, userId, taskData) => {
    const membership = await getTripMembership(tripId, userId);

    checkManagerPermission(membership);

    await validateAssignedMember(tripId, taskData.assignedToId);

    return prisma.task.create({
        data: {
            tripId,
            title: taskData.title,
            description: taskData.description,
            assignedToId: taskData.assignedToId,
            assignedById: userId,
            dueDate: taskData.dueDate
                ? new Date(taskData.dueDate)
                : null
        },
        include: {
            assignedTo: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            },
            assignedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Retrieve all tasks for a trip
export const getTripTasks = async (tripId, userId) => {
    await getTripMembership(tripId, userId);

    return prisma.task.findMany({
        where: { tripId },
        include: {
            assignedTo: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            },
            assignedBy: {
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

// Update task details
export const updateTask = async (
    tripId,
    taskId,
    userId,
    taskData
) => {
    const membership = await getTripMembership(tripId, userId);

    checkManagerPermission(membership);

    const task = await prisma.task.findFirst({
        where: {
            id: taskId,
            tripId
        }
    });

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    if (taskData.assignedToId !== undefined) {
        await validateAssignedMember(tripId, taskData.assignedToId);
    }

    return prisma.task.update({
        where: { id: taskId },
        data: {
            ...taskData,
            dueDate: taskData.dueDate !== undefined
                ? taskData.dueDate
                    ? new Date(taskData.dueDate)
                    : null
                : undefined
        },
        include: {
            assignedTo: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            },
            assignedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Update task status
export const updateTaskStatus = async (
    tripId,
    taskId,
    userId,
    status
) => {
    const membership = await getTripMembership(tripId, userId);

    const task = await prisma.task.findFirst({
        where: {
            id: taskId,
            tripId
        }
    });

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (task.assignedToId !== membership.id && !isManager) {
        throw new ApiError(
            403,
            'Only the assigned member or a manager can update task status'
        );
    }

    return prisma.task.update({
        where: { id: taskId },
        data: { status }
    });
};

// Delete a task
export const deleteTask = async (tripId, taskId, userId) => {
    const membership = await getTripMembership(tripId, userId);

    checkManagerPermission(membership);

    const task = await prisma.task.findFirst({
        where: {
            id: taskId,
            tripId
        }
    });

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    await prisma.task.delete({
        where: { id: taskId }
    });

    return task;
};
