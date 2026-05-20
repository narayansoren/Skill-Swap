import User from '../models/User.js';
import SwapRequest from '../models/SwapRequest.js';
import Session from '../models/Session.js';
import Review from '../models/Review.js';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';

export const getAdminAnalytics = async () => {
  const [totalUsers, totalRequests, pendingRequests, activeSessions, totalReviews] =
    await Promise.all([
      User.countDocuments({ role: 'user' }),
      SwapRequest.countDocuments(),
      SwapRequest.countDocuments({ status: 'pending' }),
      Session.countDocuments({ status: 'upcoming' }),
      Review.countDocuments(),
    ]);

  // Top skills by usage in profiles
  const topSkillsRaw = await Profile.aggregate([
    { $unwind: '$canTeachSkills' },
    { $group: { _id: '$canTeachSkills', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 8 },
    {
      $lookup: {
        from: 'skills',
        localField: '_id',
        foreignField: '_id',
        as: 'skill',
      },
    },
    { $unwind: '$skill' },
    { $project: { _id: 0, name: '$skill.name', count: 1 } },
  ]);

  // Requests per month (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const requestsPerMonth = await SwapRequest.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  // New users per month
  const newUsersPerMonth = await User.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo }, role: 'user' } },
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  // Most active users by number of requests sent
  const mostActiveUsers = await SwapRequest.aggregate([
    { $group: { _id: '$senderId', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'user',
      },
    },
    { $unwind: '$user' },
    { $project: { _id: 0, name: '$user.name', email: '$user.email', avatar: '$user.avatar', count: 1 } },
  ]);

  return {
    summary: {
      totalUsers,
      totalRequests,
      pendingRequests,
      activeSessions,
      totalReviews,
      completedRequests: await SwapRequest.countDocuments({ status: 'completed' }),
    },
    topSkills: topSkillsRaw,
    requestsPerMonth,
    newUsersPerMonth,
    mostActiveUsers,
  };
};
