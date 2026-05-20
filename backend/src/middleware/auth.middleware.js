import { verifyToken } from '../utils/jwt.js';
import { ApiError } from '../utils/apiError.js';
import User from '../models/User.js';

/**
 * Protect routes — verify JWT and attach user to req
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    // 1) Check cookie first
    if (req.cookies?.token) {
      token = req.cookies.token;
    }
    // 2) Fallback to Authorization header
    else if (req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(ApiError.unauthorized('You are not logged in. Please sign in to continue.'));
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return next(ApiError.unauthorized('Invalid or expired token. Please sign in again.'));
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return next(ApiError.unauthorized('User no longer exists.'));
    }

    if (user.isBlocked) {
      return next(ApiError.forbidden('Your account has been suspended. Contact support.'));
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
