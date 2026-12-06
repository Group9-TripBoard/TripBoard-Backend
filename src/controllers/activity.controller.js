
import {
    createActivity as createActivityService,
    getTripActivities as getTripActivitiesService,
    getActivityById as getActivityByIdService,
    updateActivity as updateActivityService,
    deleteActivity as deleteActivityService,
    voteOnActivity as voteOnActivityService,
    getActivityVotes as getActivityVotesService,
    addActivityComment as addActivityCommentService,
    getActivityComments as getActivityCommentsService,
    deleteActivityComment as deleteActivityCommentService
} from '../services/activity.service.js';

// Create an activity suggestion
export const createActivity = async (req, res, next) => {
    try {
        const activity = await createActivityService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Activity suggestion created successfully',
            data: activity
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve all activity suggestions for a trip
export const getTripActivities = async (req, res, next) => {
    try {
        const activities = await getTripActivitiesService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Activity suggestions retrieved successfully',
            data: activities
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve one activity suggestion
export const getActivityById = async (req, res, next) => {
    try {
        const activity = await getActivityByIdService(
            req.params.activityId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Activity suggestion retrieved successfully',
            data: activity
        });
    } catch (error) {
        next(error);
    }
};

// Update an activity suggestion
export const updateActivity = async (req, res, next) => {
    try {
        const activity = await updateActivityService(
            req.params.activityId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Activity suggestion updated successfully',
            data: activity
        });
    } catch (error) {
        next(error);
    }
};

// Delete an activity suggestion
export const deleteActivity = async (req, res, next) => {
    try {
        await deleteActivityService(
            req.params.activityId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Activity suggestion deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Cast or update a vote
export const voteOnActivity = async (req, res, next) => {
    try {
        const vote = await voteOnActivityService(
            req.params.activityId,
            req.user.id,
            req.body.vote
        );

        res.status(200).json({
            success: true,
            message: 'Activity vote submitted successfully',
            data: vote
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve activity votes
export const getActivityVotes = async (req, res, next) => {
    try {
        const votes = await getActivityVotesService(
            req.params.activityId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Activity votes retrieved successfully',
            data: votes
        });
    } catch (error) {
        next(error);
    }
};

// Add a comment
export const addActivityComment = async (req, res, next) => {
    try {
        const comment = await addActivityCommentService(
            req.params.activityId,
            req.user.id,
            req.body.comment
        );

        res.status(201).json({
            success: true,
            message: 'Activity comment added successfully',
            data: comment
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve activity comments
export const getActivityComments = async (req, res, next) => {
    try {
        const comments = await getActivityCommentsService(
            req.params.activityId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Activity comments retrieved successfully',
            data: comments
        });
    } catch (error) {
        next(error);
    }
};

// Delete a comment
export const deleteActivityComment = async (req, res, next) => {
    try {
        await deleteActivityCommentService(
            req.params.activityId,
            req.params.commentId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Activity comment deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
