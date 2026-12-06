
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Verify that the user belongs to the trip
const getMembership = async (tripId, userId) => {
    const membership = await prisma.tripMember.findUnique({
        where: {
            tripId_userId: {
                tripId,
                userId
            }
        }
    });

    if (!membership) {
        throw new ApiError(404, 'Trip not found');
    }

    return membership;
};

// Only organisers and co-organisers can manage itinerary items
const checkManagementPermission = (membership) => {
    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can manage the itinerary'
        );
    }
};

// Retrieve all itinerary items for a trip
export const getItinerary = async (tripId, userId) => {
    await getMembership(tripId, userId);

    return prisma.itineraryItem.findMany({
        where: { tripId },
        orderBy: [
            { date: 'asc' },
            { startTime: 'asc' }
        ]
    });
};

// Create an itinerary item
export const createItineraryItem = async (
    tripId,
    userId,
    itemData
) => {
    const membership = await getMembership(tripId, userId);
    checkManagementPermission(membership);

    const { date, ...otherData } = itemData;

    return prisma.itineraryItem.create({
        data: {
            ...otherData,
            date: new Date(`${date}T00:00:00.000Z`),
            tripId,
            createdById: userId
        }
    });
};

// Update an itinerary item
export const updateItineraryItem = async (
    tripId,
    itemId,
    userId,
    itemData
) => {
    const membership = await getMembership(tripId, userId);
    checkManagementPermission(membership);

    const existingItem = await prisma.itineraryItem.findFirst({
        where: {
            id: itemId,
            tripId
        }
    });

    if (!existingItem) {
        throw new ApiError(404, 'Itinerary item not found');
    }

    const updateData = { ...itemData };

    if (itemData.date !== undefined) {
        updateData.date = new Date(
            `${itemData.date}T00:00:00.000Z`
        );
    }

    return prisma.itineraryItem.update({
        where: { id: itemId },
        data: updateData
    });
};

// Delete an itinerary item
export const deleteItineraryItem = async (
    tripId,
    itemId,
    userId
) => {
    const membership = await getMembership(tripId, userId);
    checkManagementPermission(membership);

    const existingItem = await prisma.itineraryItem.findFirst({
        where: {
            id: itemId,
            tripId
        }
    });

    if (!existingItem) {
        throw new ApiError(404, 'Itinerary item not found');
    }

    await prisma.itineraryItem.delete({
        where: { id: itemId }
    });

    return true;
};
