import { sendError } from '../utils/apiResponse.js';

/**
 * Middleware factory — validates req.body against a Zod schema
 */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const errors = result.error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    return sendError(res, 'Validation failed', 422, errors);
  }
  req.body = result.data; // Use parsed/coerced data
  next();
};
