
import {
    getItinerary as getItineraryService,
    createItineraryItem as createItineraryItemService,
    updateItineraryItem as updateItineraryItemService,
    deleteItineraryItem as deleteItineraryItemService
} from '../services/itinerary.service.js';

// Retrieve trip itinerary
export const getItinerary = async (req, res, next) => {
    try {
        const itinerary = await getItineraryService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Itinerary retrieved successfully',
            data: itinerary
        });
    } catch (error) {
        next(error);
    }
};

// Create itinerary item
export const createItineraryItem = async (req, res, next) => {
    try {
        const item = await createItineraryItemService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Itinerary item created successfully',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

// Update itinerary item
export const updateItineraryItem = async (req, res, next) => {
    try {
        const item = await updateItineraryItemService(
            req.params.tripId,
            req.params.itemId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Itinerary item updated successfully',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

// Delete itinerary item
export const deleteItineraryItem = async (req, res, next) => {
    try {
        await deleteItineraryItemService(
            req.params.tripId,
            req.params.itemId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Itinerary item deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
