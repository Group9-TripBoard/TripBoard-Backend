import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

export const getAllUsers = async () => {
    return prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            platformRole: true,
            status: true,
            createdAt: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};

export const getUserById = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
            platformRole: true,
            status: true,
            createdAt: true,
            updatedAt: true
        }
    });

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
};

export const updateUserStatus = async (userId, status) => {
    const user = await prisma.user.findUnique({
        where: { id: userId }
    });

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return prisma.user.update({
        where: { id: userId },
        data: { status },
        select: {
            id: true,
            name: true,
            email: true,
            platformRole: true,
            status: true,
            updatedAt: true
        }
    });
};