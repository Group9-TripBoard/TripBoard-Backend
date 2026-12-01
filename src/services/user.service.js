
import prisma from '../config/database.js';

export const getUserProfile = async (userId) => {
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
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

    return user;
};
