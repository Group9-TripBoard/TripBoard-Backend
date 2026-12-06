import express from 'express';
import authenticate from '../middleware/auth.middleware.js';
import ApiError from '../utils/ApiError.js';

import {
    getUsers,
    getUser,
    changeUserStatus
} from '../controllers/admin.controller.js';

const router = express.Router();

router.use(authenticate);

router.use((req, res, next) => {
    if (req.user.platformRole !== 'ADMIN') {
        return next(new ApiError(403, 'Administrator access required'));
    }

    next();
});

router.get('/users', getUsers);
router.get('/users/:userId', getUser);
router.patch('/users/:userId/status', changeUserStatus);

export default router;