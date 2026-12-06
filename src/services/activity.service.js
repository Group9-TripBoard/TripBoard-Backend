
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Check whether the user belongs to the trip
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

// Check whether the user can manage any activity suggestion
const checkManagementPermission = (membership) => {
    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can manage this activity'
        );
    }
};

// Check trip membership through an activity suggestion
const getActivityWithMembership = async (activityId, userId) => {
    const activity = await prisma.activitySuggestion.findUnique({
        where: { id: activityId },
        include: {
            suggestedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });

    if (!activity) {
        throw new ApiError(404, 'Activity suggestion not found');
    }

    const membership = await getMembership(activity.tripId, userId);

    return { activity, membership };
};

// Create an activity suggestion
export const createActivity = async (tripId, userId, activityData) => {
    await getMembership(tripId, userId);

    return prisma.activitySuggestion.create({
        data: {
            ...activityData,
            tripId,
            suggestedById: userId
        },
        include: {
            suggestedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Retrieve all activity suggestions for a trip
export const getTripActivities = async (tripId, userId) => {
    await getMembership(tripId, userId);

    return prisma.activitySuggestion.findMany({
        where: { tripId },
        include: {
            suggestedBy: {
                select: {
                    id: true,
                    name: true
                }
            },
            _count: {
                select: {
                    votes: true,
                    comments: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};

// Retrieve one activity suggestion
export const getActivityById = async (activityId, userId) => {
    const { activity } = await getActivityWithMembership(
        activityId,
        userId
    );

    return prisma.activitySuggestion.findUnique({
        where: { id: activity.id },
        include: {
            suggestedBy: {
                select: {
                    id: true,
                    name: true
                }
            },
            votes: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            },
            comments: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'asc'
                }
            },
            _count: {
                select: {
                    votes: true,
                    comments: true
                }
            }
        }
    });
};

// Update an activity suggestion
export const updateActivity = async (
    activityId,
    userId,
    activityData
) => {
    const { activity, membership } = await getActivityWithMembership(
        activityId,
        userId
    );

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && activity.suggestedById !== userId) {
        throw new ApiError(
            403,
            'You can only update your own activity suggestions'
        );
    }

    return prisma.activitySuggestion.update({
        where: { id: activityId },
        data: activityData,
        include: {
            suggestedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Delete an activity suggestion
export const deleteActivity = async (activityId, userId) => {
    const { activity, membership } = await getActivityWithMembership(
        activityId,
        userId
    );

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && activity.suggestedById !== userId) {
        throw new ApiError(
            403,
            'You can only delete your own activity suggestions'
        );
    }

    await prisma.activitySuggestion.delete({
        where: { id: activityId }
    });
};

// Cast or update an activity vote
export const voteOnActivity = async (
    activityId,
    userId,
    vote
) => {
    const { activity } = await getActivityWithMembership(
        activityId,
        userId
    );

    return prisma.activityVote.upsert({
        where: {
            activitySuggestionId_userId: {
                activitySuggestionId: activity.id,
                userId
            }
        },
        create: {
            activitySuggestionId: activity.id,
            userId,
            vote
        },
        update: {
            vote
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Retrieve votes for an activity
export const getActivityVotes = async (activityId, userId) => {
    const { activity } = await getActivityWithMembership(
        activityId,
        userId
    );

    return prisma.activityVote.findMany({
        where: {
            activitySuggestionId: activity.id
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'asc'
        }
    });
};

// Add a comment to an activity
export const addActivityComment = async (
    activityId,
    userId,
    comment
) => {
    const { activity } = await getActivityWithMembership(
        activityId,
        userId
    );

    return prisma.activityComment.create({
        data: {
            activitySuggestionId: activity.id,
            userId,
            comment
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

// Retrieve comments for an activity
export const getActivityComments = async (activityId, userId) => {
    const { activity } = await getActivityWithMembership(
        activityId,
        userId
    );

    return prisma.activityComment.findMany({
        where: {
            activitySuggestionId: activity.id
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'asc'
        }
    });
};

// Delete a comment
export const deleteActivityComment = async (
    activityId,
    commentId,
    userId
) => {
    const { activity, membership } = await getActivityWithMembership(
        activityId,
        userId
    );

    const comment = await prisma.activityComment.findFirst({
        where: {
            id: commentId,
            activitySuggestionId: activity.id
        }
    });

    if (!comment) {
        throw new ApiError(404, 'Activity comment not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && comment.userId !== userId) {
        throw new ApiError(
            403,
            'You can only delete your own comments'
        );
    }

    await prisma.activityComment.delete({
        where: { id: commentId }
    });
};
