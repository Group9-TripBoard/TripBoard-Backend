import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

export const getUserNotifications = async (userId) => {
    return prisma.notification.findMany({
        where: { userId },
        include: {
            trip: {
                select: {
                    id: true,
                    name: true,
                    destination: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};

export const markNotificationAsRead = async (notificationId, userId) => {
    const notification = await prisma.notification.findFirst({
        where: {
            id: notificationId,
            userId
        }
    });

    if (!notification) {
        throw new ApiError(404, 'Notification not found');
    }

    return prisma.notification.update({
        where: { id: notificationId },
        data: {
            isRead: true,
            readAt: new Date()
        }
    });
};

export const markAllNotificationsAsRead = async (userId) => {
    const result = await prisma.notification.updateMany({
        where: {
            userId,
            isRead: false
        },
        data: {
            isRead: true,
            readAt: new Date()
        }
    });

    return {
        updatedCount: result.count
    };
};