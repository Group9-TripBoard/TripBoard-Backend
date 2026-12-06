import express from 'express';
import {
    getInvitationByToken,
    acceptInvitation,
    declineInvitation
} from '../controllers/invitation.controller.js';
import authenticate from '../middleware/auth.middleware.js';

const router = express.Router();

// Preview an invitation using its token (public)
router.get('/:token', getInvitationByToken);

// Accept an invitation (authenticated users only)
router.post('/:token/accept', authenticate, acceptInvitation);

// Decline an invitation (authenticated users only)
router.post('/:token/decline', authenticate, declineInvitation);

export default router;