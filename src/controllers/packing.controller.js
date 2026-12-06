
import {
    createPackingItem as createPackingItemService,
    getTripPackingList as getTripPackingListService,
    updatePackingItem as updatePackingItemService,
    togglePackingItem as togglePackingItemService,
    deletePackingItem as deletePackingItemService
} from '../services/packing.service.js';

export const createPackingItem = async (req, res, next) => {
    try {
        const item = await createPackingItemService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Packing item added successfully',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const getTripPackingList = async (req, res, next) => {
    try {
        const items = await getTripPackingListService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Packing list retrieved successfully',
            data: items
        });
    } catch (error) {
        next(error);
    }
};

export const updatePackingItem = async (req, res, next) => {
    try {
        const item = await updatePackingItemService(
            req.params.itemId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Packing item updated successfully',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const togglePackingItem = async (req, res, next) => {
    try {
        const item = await togglePackingItemService(
            req.params.itemId,
            req.user.id,
            req.body.isPacked
        );

        res.status(200).json({
            success: true,
            message: 'Packing item status updated successfully',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const deletePackingItem = async (req, res, next) => {
    try {
        await deletePackingItemService(
            req.params.itemId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Packing item deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
