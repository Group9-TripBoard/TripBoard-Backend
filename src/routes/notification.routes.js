import express from 'express';
import authenticate from '../middleware/auth.middleware.js';

import {
    getNotifications,
    markAsRead,
    markAllAsRead
} from '../controllers/notification.controller.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getNotifications);
router.patch('/read-all', markAllAsRead);
router.patch('/:notificationId/read', markAsRead);

export default router;