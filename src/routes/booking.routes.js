
import express from 'express';

import {
    createBooking,
    getTripBookings,
    getBookingById,
    updateBooking,
    deleteBooking
} from '../controllers/booking.controller.js';

import {
    createBookingSchema,
    updateBookingSchema
} from '../validators/booking.validation.js';

import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';

const router = express.Router({ mergeParams: true });

router.use(authenticate);

// Create and retrieve trip bookings
router.post(
    '/bookings',
    validate(createBookingSchema),
    createBooking
);

router.get('/bookings', getTripBookings);

// Retrieve, update and delete an individual booking
router.get('/bookings/:bookingId', getBookingById);

router.patch(
    '/bookings/:bookingId',
    validate(updateBookingSchema),
    updateBooking
);

router.delete('/bookings/:bookingId', deleteBooking);

export default router;
