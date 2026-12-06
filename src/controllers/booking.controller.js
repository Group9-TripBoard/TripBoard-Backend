
import {
    createBooking as createBookingService,
    getTripBookings as getTripBookingsService,
    getBookingById as getBookingByIdService,
    updateBooking as updateBookingService,
    deleteBooking as deleteBookingService
} from '../services/booking.service.js';

// Create booking
export const createBooking = async (req, res, next) => {
    try {
        const result = await createBookingService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Get all trip bookings
export const getTripBookings = async (req, res, next) => {
    try {
        const result = await getTripBookingsService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip bookings retrieved successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Get one booking
export const getBookingById = async (req, res, next) => {
    try {
        const result = await getBookingByIdService(
            req.params.tripId,
            req.params.bookingId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Booking retrieved successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Update booking
export const updateBooking = async (req, res, next) => {
    try {
        const result = await updateBookingService(
            req.params.tripId,
            req.params.bookingId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Booking updated successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Delete booking
export const deleteBooking = async (req, res, next) => {
    try {
        await deleteBookingService(
            req.params.tripId,
            req.params.bookingId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Booking deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
