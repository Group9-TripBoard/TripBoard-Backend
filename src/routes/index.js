
import express from 'express';
import tripRoutes from './trip.routes.js';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import invitationRoutes from './invitation.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/trips', tripRoutes);
router.use('/invitations', invitationRoutes);

export default router;
