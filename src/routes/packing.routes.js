
import express from 'express';

import {
    createPackingItem,
    getTripPackingList,
    updatePackingItem,
    togglePackingItem,
    deletePackingItem
} from '../controllers/packing.controller.js';

import {
    createPackingItemSchema,
    updatePackingItemSchema,
    togglePackingItemSchema
} from '../validators/packing.validation.js';

import authenticate from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';

const router = express.Router({ mergeParams: true });

router.use(authenticate);

// Add a packing item
router.post(
    '/packing-list',
    validate(createPackingItemSchema),
    createPackingItem
);

// Retrieve trip packing list
router.get('/packing-list', getTripPackingList);

// Update a packing item
router.patch(
    '/packing-list/:itemId',
    validate(updatePackingItemSchema),
    updatePackingItem
);

// Mark item as packed or unpacked
router.patch(
    '/packing-list/:itemId/complete',
    validate(togglePackingItemSchema),
    togglePackingItem
);

// Delete a packing item
router.delete('/packing-list/:itemId', deletePackingItem);

export default router;
