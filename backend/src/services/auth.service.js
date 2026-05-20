import User from '../models/User.js';
import Profile from '../models/Profile.js';
import { hashPassword, comparePassword } from '../utils/bcrypt.js';
import { generateToken, setCookieToken } from '../utils/jwt.js';
import { ApiError } from '../utils/apiError.js';

export const signupService = async (data, res) => {
  const { name, email, password } = data;

  // Check for existing user
  const existing = await User.findOne({ email });
  if (existing) throw ApiError.conflict('Email is already registered');

  const hashed = await hashPassword(password);
  const user = await User.create({ name, email, password: hashed });

  // Create a blank profile for the user
  await Profile.create({ userId: user._id });

  const token = generateToken({ id: user._id, role: user.role });
  setCookieToken(res, token);

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    token,
  };
};

export const loginService = async (data, res) => {
  const { email, password } = data;

  const user = await User.findOne({ email }).select('+password');
  if (!user) throw ApiError.unauthorized('Invalid email or password');

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw ApiError.unauthorized('Invalid email or password');

  if (user.isBlocked) throw ApiError.forbidden('Your account has been suspended');

  // Update last active
  user.lastActive = Date.now();
  await user.save({ validateBeforeSave: false });

  const token = generateToken({ id: user._id, role: user.role });
  setCookieToken(res, token);

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    token,
  };
};
