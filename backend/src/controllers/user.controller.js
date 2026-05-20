import User from '../models/User.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';
import fs from 'fs';

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('profile');
    sendSuccess(res, 'User fetched', user);
  } catch (err) { next(err); }
};

export const updateMe = async (req, res, next) => {
  try {
    const { name } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true, runValidators: true }
    ).populate('profile');
    sendSuccess(res, 'Profile updated', user);
  } catch (err) { next(err); }
};

export const uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) throw ApiError.badRequest('No file uploaded');
    const user = await User.findById(req.user._id);

    // Delete old avatar from Cloudinary
    if (user.avatarPublicId) {
      await deleteFromCloudinary(user.avatarPublicId);
    }

    const { url, publicId } = await uploadToCloudinary(req.file.path, 'skillswap/avatars');
    fs.unlinkSync(req.file.path); // cleanup local file

    user.avatar = url;
    user.avatarPublicId = publicId;
    await user.save({ validateBeforeSave: false });

    sendSuccess(res, 'Avatar uploaded', { avatar: url });
  } catch (err) {
    if (req.file?.path) fs.unlinkSync(req.file.path);
    next(err);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate('profile');
    if (!user) throw ApiError.notFound('User not found');
    sendSuccess(res, 'User fetched', user);
  } catch (err) { next(err); }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const options = getPaginationOptions(req.query);
    const filter = {};
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];

    const result = await User.paginate(filter, {
      ...options,
      populate: 'profile',
      select: '-password',
    });

    sendSuccess(res, 'Users fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};
