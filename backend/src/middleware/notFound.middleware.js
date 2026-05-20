import { ApiError } from '../utils/apiError.js';

/**
 * 404 Not Found handler — must be registered AFTER all routes
 */
export const notFound = (req, res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};
