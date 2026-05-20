import Review from '../models/Review.js';
import Session from '../models/Session.js';
import Profile from '../models/Profile.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { createNotification } from '../services/notification.service.js';
import { NOTIFICATION_TYPES } from '../utils/constants.js';

export const createReview = async (req, res, next) => {
  try {
    const { sessionId, reviewedUserId, rating, feedback } = req.body;

    // Verify session is completed
    const session = await Session.findById(sessionId);
    if (!session) throw ApiError.notFound('Session not found');
    if (session.status !== 'completed')
      throw ApiError.badRequest('Can only review after session is completed');

    // Verify reviewer is participant
    const isParticipant =
      session.userAId.toString() === req.user._id.toString() ||
      session.userBId.toString() === req.user._id.toString();
    if (!isParticipant) throw ApiError.forbidden('You are not part of this session');

    // Verify reviewed user is the other participant
    const isOtherUser =
      session.userAId.toString() === reviewedUserId.toString() ||
      session.userBId.toString() === reviewedUserId.toString();
    if (!isOtherUser) throw ApiError.badRequest('Invalid reviewed user');
    if (reviewedUserId === req.user._id.toString())
      throw ApiError.badRequest('Cannot review yourself');

    const review = await Review.create({
      sessionId,
      reviewerId: req.user._id,
      reviewedUserId,
      rating,
      feedback,
    });

    // Update profile rating
    const reviews = await Review.find({ reviewedUserId });
    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Profile.findOneAndUpdate(
      { userId: reviewedUserId },
      { ratingAverage: Math.round(avg * 10) / 10, totalRatings: reviews.length }
    );

    // Notify reviewed user
    await createNotification({
      userId: reviewedUserId,
      type: NOTIFICATION_TYPES.REVIEW,
      title: 'New Review Received',
      message: `You received a ${rating}-star review!`,
      refId: review._id,
      refModel: 'Review',
    });

    sendSuccess(res, 'Review submitted', review, null, 201);
  } catch (err) { next(err); }
};

export const getReviewsForUser = async (req, res, next) => {
  try {
    const reviews = await Review.find({ reviewedUserId: req.params.userId })
      .populate('reviewerId', 'name avatar')
      .sort({ createdAt: -1 });
    sendSuccess(res, 'Reviews fetched', reviews);
  } catch (err) { next(err); }
};

export const getMyReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ reviewedUserId: req.user._id })
      .populate('reviewerId', 'name avatar')
      .populate('sessionId', 'scheduledAt')
      .sort({ createdAt: -1 });
    sendSuccess(res, 'My reviews fetched', reviews);
  } catch (err) { next(err); }
};

export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) throw ApiError.notFound('Review not found');
    if (review.reviewerId.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      throw ApiError.forbidden('Not authorized to delete this review');
    await review.deleteOne();
    sendSuccess(res, 'Review deleted');
  } catch (err) { next(err); }
};
