
import express from 'express';

import {
    setExpectedContribution,
    createContribution,
    getTripContributions,
    updateContribution
} from '../controllers/contribution.controller.js';

import {
    setExpectedContributionSchema,
    createContributionSchema,
    updateContributionSchema
} from '../validators/contribution.validation.js';

import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';

const router = express.Router({ mergeParams: true });

router.use(authenticate);

// Set a member's expected contribution
router.patch(
    '/members/:memberId/expected-contribution',
    validate(setExpectedContributionSchema),
    setExpectedContribution
);

// Record and view trip contributions
router.post(
    '/contributions',
    validate(createContributionSchema),
    createContribution
);

router.get(
    '/contributions',
    getTripContributions
);

// Update a contribution record
router.patch(
    '/contributions/:contributionId',
    validate(updateContributionSchema),
    updateContribution
);

export default router;
