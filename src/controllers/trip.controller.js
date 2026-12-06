
import {
    createTrip as createTripService,
    getTrips as getTripsService,
    getTripById as getTripByIdService,
    updateTrip as updateTripService,
    deleteTrip as deleteTripService
} from '../services/trip.service.js';

// Create a new trip
export const createTrip = async (req, res, next) => {
    try {
        const trip = await createTripService(req.body, req.user.id);

        res.status(201).json({
            success: true,
            message: 'Trip created successfully',
            data: trip
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve all trips belonging to the authenticated user
export const getTrips = async (req, res, next) => {
    try {
        const trips = await getTripsService(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Trips retrieved successfully',
            data: trips
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve a specific trip
export const getTripById = async (req, res, next) => {
    try {
        const trip = await getTripByIdService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip retrieved successfully',
            data: trip
        });
    } catch (error) {
        next(error);
    }
};

// Update trip details
export const updateTrip = async (req, res, next) => {
    try {
        const trip = await updateTripService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Trip updated successfully',
            data: trip
        });
    } catch (error) {
        next(error);
    }
};

// Delete a trip
export const deleteTrip = async (req, res, next) => {
    try {
        await deleteTripService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
