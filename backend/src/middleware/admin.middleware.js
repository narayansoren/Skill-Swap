import { ApiError } from '../utils/apiError.js';

/**
 * Restrict to admin role only
 */
export const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return next(ApiError.forbidden('Access denied. Admin only.'));
  }
  next();
};
