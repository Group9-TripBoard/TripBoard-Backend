
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Create a trip and automatically register its creator as the organiser
export const createTrip = async (tripData, userId) => {
    const {
        name,
        destination,
        departureDate,
        returnDate,
        travelMethod,
        description
    } = tripData;

    const trip = await prisma.$transaction(async (tx) => {
        const newTrip = await tx.trip.create({
            data: {
                name,
                destination,
                departureDate: departureDate
                    ? new Date(`${departureDate}T00:00:00.000Z`)
                    : null,
                returnDate: returnDate
                    ? new Date(`${returnDate}T00:00:00.000Z`)
                    : null,
                travelMethod: travelMethod ?? null,
                description: description ?? null,
                createdById: userId
            }
        });

        await tx.tripMember.create({
            data: {
                tripId: newTrip.id,
                userId,
                role: 'ORGANISER'
            }
        });

        return newTrip;
    });

    return trip;
};

// Retrieve all trips belonging to the authenticated user
export const getTrips = async (userId) => {
    const trips = await prisma.trip.findMany({
        where: {
            members: {
                some: {
                    userId
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    return trips;
};

// Retrieve a specific trip accessible to the authenticated user
export const getTripById = async (tripId, userId) => {
    const trip = await prisma.trip.findFirst({
        where: {
            id: tripId,
            members: {
                some: {
                    userId
                }
            }
        }
    });

    if (!trip) {
        throw new ApiError(404, 'Trip not found');
    }

    return trip;
};

// Update trip details (Organiser and Co-organiser only)
export const updateTrip = async (tripId, userId, tripData) => {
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

    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can update trip details'
        );
    }

    const existingTrip = await prisma.trip.findUnique({
        where: { id: tripId }
    });

    const departureDate = tripData.departureDate !== undefined
        ? tripData.departureDate
        : existingTrip.departureDate?.toISOString().slice(0, 10);

    const returnDate = tripData.returnDate !== undefined
        ? tripData.returnDate
        : existingTrip.returnDate?.toISOString().slice(0, 10);

    if (
        departureDate &&
        returnDate &&
        new Date(returnDate) < new Date(departureDate)
    ) {
        throw new ApiError(
            400,
            'Return date cannot be earlier than departure date'
        );
    }

    const updateData = { ...tripData };

    if (tripData.departureDate !== undefined) {
        updateData.departureDate = tripData.departureDate
            ? new Date(`${tripData.departureDate}T00:00:00.000Z`)
            : null;
    }

    if (tripData.returnDate !== undefined) {
        updateData.returnDate = tripData.returnDate
            ? new Date(`${tripData.returnDate}T00:00:00.000Z`)
            : null;
    }

    const updatedTrip = await prisma.trip.update({
        where: { id: tripId },
        data: updateData
    });

    return updatedTrip;
};

// Delete a trip (Organiser only)
export const deleteTrip = async (tripId, userId) => {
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

    if (membership.role !== 'ORGANISER') {
        throw new ApiError(
            403,
            'Only the organiser can delete this trip'
        );
    }

    await prisma.trip.delete({
        where: { id: tripId }
    });

    return true;
};
