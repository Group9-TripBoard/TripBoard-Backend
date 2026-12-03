import express from 'express';
import {
    createTrip,
    getTrips,
    getTripById,
    updateTrip,
    deleteTrip
} from '../controllers/trip.controller.js';
import {
    getTripMembers,
    updateMemberRole,
    removeTripMember
} from '../controllers/member.controller.js';
import {
    createInvitation,
    getInvitations
} from '../controllers/invitation.controller.js';
import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';
import {
    createTripSchema,
    updateTripSchema
} from '../validators/trip.validation.js';
import {
    createInvitationSchema
} from '../validators/invitation.validation.js';
import {
    updateMemberRoleSchema
} from '../validators/member.validation.js';

const router = express.Router();

// All trip routes require authentication
router.use(authenticate);

// Create a new trip
router.post('/', validate(createTripSchema), createTrip);

// Retrieve all trips belonging to the authenticated user
router.get('/', getTrips);

// Retrieve members of a trip
router.get('/:tripId/members', getTripMembers);

// Update a trip member's role
router.patch(
    '/:tripId/members/:memberId',
    validate(updateMemberRoleSchema),
    updateMemberRole
);

// Remove a member from a trip
router.delete(
    '/:tripId/members/:memberId',
    removeTripMember
);

// Create an invitation for a trip
router.post(
    '/:tripId/invitations',
    validate(createInvitationSchema),
    createInvitation
);

// Retrieve invitations belonging to a trip
router.get('/:tripId/invitations', getInvitations);

// Retrieve a specific trip
router.get('/:tripId', getTripById);

// Update trip details
router.patch('/:tripId', validate(updateTripSchema), updateTrip);

// Delete a trip (Organiser only)
router.delete('/:tripId', deleteTrip);

export default router;