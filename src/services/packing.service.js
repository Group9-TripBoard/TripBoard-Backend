
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Check that the user belongs to the trip
const getTripMembership = async (tripId, userId) => {
    const membership = await prisma.tripMember.findUnique({
        where: {
            tripId_userId: {
                tripId,
                userId
            }
        }
    });

    if (!membership) {
        throw new ApiError(404, 'Trip not found or you are not a member');
    }

    return membership;
};

// Add a packing item
export const createPackingItem = async (tripId, userId, itemData) => {
    await getTripMembership(tripId, userId);

    return prisma.packingItem.create({
        data: {
            tripId,
            name: itemData.name,
            description: itemData.description,
            quantity: itemData.quantity ?? 1,
            addedById: userId
        },
        include: {
            addedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Retrieve all packing items for a trip
export const getTripPackingList = async (tripId, userId) => {
    await getTripMembership(tripId, userId);

    return prisma.packingItem.findMany({
        where: { tripId },
        include: {
            addedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};

// Update a packing item
export const updatePackingItem = async (
    itemId,
    userId,
    itemData
) => {
    const item = await prisma.packingItem.findUnique({
        where: { id: itemId }
    });

    if (!item) {
        throw new ApiError(404, 'Packing item not found');
    }

    const membership = await getTripMembership(item.tripId, userId);

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (item.addedById !== userId && !isManager) {
        throw new ApiError(
            403,
            'You can only update packing items you added'
        );
    }

    return prisma.packingItem.update({
        where: { id: itemId },
        data: itemData,
        include: {
            addedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Mark a packing item as packed or unpacked
export const togglePackingItem = async (
    itemId,
    userId,
    isPacked
) => {
    return updatePackingItem(itemId, userId, { isPacked });
};

// Delete a packing item
export const deletePackingItem = async (itemId, userId) => {
    const item = await prisma.packingItem.findUnique({
        where: { id: itemId }
    });

    if (!item) {
        throw new ApiError(404, 'Packing item not found');
    }

    const membership = await getTripMembership(item.tripId, userId);

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (item.addedById !== userId && !isManager) {
        throw new ApiError(
            403,
            'You can only delete packing items you added'
        );
    }

    return prisma.packingItem.delete({
        where: { id: itemId }
    });
};
