
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Check trip membership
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
        throw new ApiError(404, 'Trip not found');
    }

    return membership;
};

// Check organiser/co-organiser permissions
const checkManagerPermission = (membership) => {
    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can manage trip bookings'
        );
    }
};

// Create a booking
export const createBooking = async (
    tripId,
    userId,
    bookingData
) => {
    const membership = await getTripMembership(tripId, userId);

    checkManagerPermission(membership);

    return prisma.booking.create({
        data: {
            tripId,
            title: bookingData.title,
            type: bookingData.type,
            provider: bookingData.provider,
            bookingReference: bookingData.bookingReference,
            bookingDate: bookingData.bookingDate
                ? new Date(bookingData.bookingDate)
                : undefined,
            confirmationUrl: bookingData.confirmationUrl,
            notes: bookingData.notes,
            createdById: userId
        },
        include: {
            createdBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Get all bookings for a trip
export const getTripBookings = async (tripId, userId) => {
    await getTripMembership(tripId, userId);

    return prisma.booking.findMany({
        where: { tripId },
        include: {
            createdBy: {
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

// Get one booking
export const getBookingById = async (
    tripId,
    bookingId,
    userId
) => {
    await getTripMembership(tripId, userId);

    const booking = await prisma.booking.findFirst({
        where: {
            id: bookingId,
            tripId
        },
        include: {
            createdBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });

    if (!booking) {
        throw new ApiError(404, 'Booking not found');
    }

    return booking;
};

// Update a booking
export const updateBooking = async (
    tripId,
    bookingId,
    userId,
    bookingData
) => {
    const membership = await getTripMembership(tripId, userId);

    const booking = await prisma.booking.findFirst({
        where: {
            id: bookingId,
            tripId
        }
    });

    if (!booking) {
        throw new ApiError(404, 'Booking not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && booking.createdById !== userId) {
        throw new ApiError(
            403,
            'You can only update bookings you created'
        );
    }

    return prisma.booking.update({
        where: { id: bookingId },
        data: {
            ...bookingData,
            bookingDate: bookingData.bookingDate
                ? new Date(bookingData.bookingDate)
                : undefined
        },
        include: {
            createdBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Delete a booking
export const deleteBooking = async (
    tripId,
    bookingId,
    userId
) => {
    const membership = await getTripMembership(tripId, userId);

    const booking = await prisma.booking.findFirst({
        where: {
            id: bookingId,
            tripId
        }
    });

    if (!booking) {
        throw new ApiError(404, 'Booking not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && booking.createdById !== userId) {
        throw new ApiError(
            403,
            'You can only delete bookings you created'
        );
    }

    await prisma.booking.delete({
        where: { id: bookingId }
    });
};
