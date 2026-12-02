
import express from 'express';
import {
    createTrip,
    getTrips,
    getTripById,
    updateTrip,
    deleteTrip
} from '../controllers/trip.controller.js';
import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';
import {
    createTripSchema,
    updateTripSchema
} from '../validators/trip.validation.js';

const router = express.Router();

// All trip routes require authentication
router.use(authenticate);

// Create a new trip
router.post('/', validate(createTripSchema), createTrip);

// Retrieve all trips belonging to the authenticated user
router.get('/', getTrips);

// Retrieve a specific trip
router.get('/:tripId', getTripById);

// Update trip details
router.patch('/:tripId', validate(updateTripSchema), updateTrip);

// Delete a trip (Organiser only)
router.delete('/:tripId', deleteTrip);

export default router;
