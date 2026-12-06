
import express from 'express';

import {
    getActivityById,
    updateActivity,
    deleteActivity,
    voteOnActivity,
    getActivityVotes,
    addActivityComment,
    getActivityComments,
    deleteActivityComment
} from '../controllers/activity.controller.js';

import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';

import {
    updateActivitySchema,
    activityVoteSchema,
    activityCommentSchema
} from '../validators/activity.validation.js';

const router = express.Router();

// Require authentication for all activity routes
router.use(authenticate);

// Individual activity operations
router.get('/:activityId', getActivityById);
router.patch('/:activityId', validate(updateActivitySchema), updateActivity);
router.delete('/:activityId', deleteActivity);

// Activity voting
router.post('/:activityId/votes', validate(activityVoteSchema), voteOnActivity);
router.get('/:activityId/votes', getActivityVotes);

// Activity comments
router.post('/:activityId/comments', validate(activityCommentSchema), addActivityComment);
router.get('/:activityId/comments', getActivityComments);
router.delete('/:activityId/comments/:commentId', deleteActivityComment);

export default router;
