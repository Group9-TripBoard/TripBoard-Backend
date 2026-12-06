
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
import {
    getItinerary,
    createItineraryItem,
    updateItineraryItem,
    deleteItineraryItem
} from '../controllers/itinerary.controller.js';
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
import {
    createItineraryItemSchema,
    updateItineraryItemSchema
} from '../validators/itinerary.validation.js';
import {
    createActivity,
    getTripActivities
} from '../controllers/activity.controller.js';
import {
    createActivitySchema
} from '../validators/activity.validation.js';
import budgetRoutes from './budget.routes.js';
import contributionRoutes from './contribution.routes.js';
import bookingRoutes from './booking.routes.js';
import packingRoutes from './packing.routes.js';
import taskRoutes from './task.routes.js';

const router = express.Router();

router.use(authenticate);

// Trip management
router.post('/', validate(createTripSchema), createTrip);
router.get('/', getTrips);

// Trip members
router.get('/:tripId/members', getTripMembers);
router.patch('/:tripId/members/:memberId', validate(updateMemberRoleSchema), updateMemberRole);
router.delete('/:tripId/members/:memberId', removeTripMember);

// Trip invitations
router.post('/:tripId/invitations', validate(createInvitationSchema), createInvitation);
router.get('/:tripId/invitations', getInvitations);

// Trip itinerary
router.get('/:tripId/itinerary', getItinerary);
router.post('/:tripId/itinerary', validate(createItineraryItemSchema), createItineraryItem);
router.patch('/:tripId/itinerary/:itemId', validate(updateItineraryItemSchema), updateItineraryItem);
router.delete('/:tripId/itinerary/:itemId', deleteItineraryItem);

// Trip activity suggestions
router.post('/:tripId/activities', validate(createActivitySchema), createActivity);
router.get('/:tripId/activities', getTripActivities);

// Trip budget and expenses
router.use('/:tripId', budgetRoutes);

// Trip contributions
router.use('/:tripId', contributionRoutes);

// Trip bookings
router.use('/:tripId', bookingRoutes);

// Trip packing list
router.use('/:tripId', packingRoutes);

// Trip tasks
router.use('/:tripId', taskRoutes);

// Individual trip operations
router.get('/:tripId', getTripById);
router.patch('/:tripId', validate(updateTripSchema), updateTrip);
router.delete('/:tripId', deleteTrip);

export default router;
