import Profile from '../models/Profile.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';

export const getMyProfile = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id })
      .populate('canTeachSkills', 'name categoryId')
      .populate('wantToLearnSkills', 'name categoryId');
    if (!profile) throw ApiError.notFound('Profile not found');
    sendSuccess(res, 'Profile fetched', profile);
  } catch (err) { next(err); }
};

export const updateMyProfile = async (req, res, next) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user._id },
      req.body,
      { new: true, upsert: true, runValidators: true }
    )
      .populate('canTeachSkills', 'name categoryId')
      .populate('wantToLearnSkills', 'name categoryId');
    sendSuccess(res, 'Profile updated', profile);
  } catch (err) { next(err); }
};

export const getProfileByUserId = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ userId: req.params.userId })
      .populate('canTeachSkills', 'name categoryId')
      .populate('wantToLearnSkills', 'name categoryId')
      .populate('userId', 'name email avatar lastActive');
    if (!profile) throw ApiError.notFound('Profile not found');
    sendSuccess(res, 'Profile fetched', profile);
  } catch (err) { next(err); }
};

export const getAllProfiles = async (req, res, next) => {
  try {
    const { search, location, availability, teachSkill, learnSkill, sortBy } = req.query;
    const options = getPaginationOptions(req.query);

    const filter = {};
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (availability) filter.availability = { $in: [availability] };
    if (teachSkill) filter.canTeachSkills = teachSkill;
    if (learnSkill) filter.wantToLearnSkills = learnSkill;

    const sortOptions = {};
    if (sortBy === 'rating') sortOptions.ratingAverage = -1;
    else sortOptions.createdAt = -1;

    const result = await Profile.paginate(filter, {
      ...options,
      sort: sortOptions,
      populate: [
        { path: 'userId', select: 'name email avatar lastActive' },
        { path: 'canTeachSkills', select: 'name' },
        { path: 'wantToLearnSkills', select: 'name' },
      ],
    });

    // Filter by user name search after populate
    let docs = result.docs;
    if (search) {
      docs = docs.filter(
        (p) =>
          p.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
          p.bio?.toLowerCase().includes(search.toLowerCase())
      );
    }

    sendSuccess(res, 'Profiles fetched', docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};
