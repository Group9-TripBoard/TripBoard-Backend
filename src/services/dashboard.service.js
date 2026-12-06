import prisma from '../config/database.js';

export const getDashboard = async (userId) => {
    const now = new Date();

    const [memberships, pendingTasks] = await Promise.all([
        prisma.tripMember.findMany({
            where: { userId },
            include: {
                trip: {
                    select: {
                        id: true,
                        departureDate: true,
                        returnDate: true
                    }
                }
            }
        }),

        prisma.task.count({
            where: {
                assignedTo: {
                    is: {
                        userId
                    }
                },
                status: {
                    in: ['PENDING', 'IN_PROGRESS']
                }
            }
        })
    ]);

    const totalTrips = memberships.length;

    const upcomingTrips = memberships.filter(
        membership =>
            membership.trip.departureDate &&
            membership.trip.departureDate >= now
    ).length;

    const completedTrips = memberships.filter(
        membership =>
            membership.trip.returnDate &&
            membership.trip.returnDate < now
    ).length;

    return {
        totalTrips,
        upcomingTrips,
        completedTrips,
        pendingTasks
    };
};