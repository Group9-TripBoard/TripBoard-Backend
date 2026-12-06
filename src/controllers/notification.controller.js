import {
    getUserNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead
} from '../services/notification.service.js';

export const getNotifications = async (req, res, next) => {
    try {
        const data = await getUserNotifications(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Notifications retrieved successfully',
            data
        });
    } catch (error) {
        next(error);
    }
};

export const markAsRead = async (req, res, next) => {
    try {
        const data = await markNotificationAsRead(
            req.params.notificationId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Notification marked as read',
            data
        });
    } catch (error) {
        next(error);
    }
};

export const markAllAsRead = async (req, res, next) => {
    try {
        const data = await markAllNotificationsAsRead(req.user.id);

        res.status(200).json({
            success: true,
            message: 'All notifications marked as read',
            data
        });
    } catch (error) {
        next(error);
    }
};