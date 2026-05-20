/**
 * Standardized API response format
 */
export class ApiResponse {
  constructor(statusCode, message, data = null, meta = null) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    if (data !== null) this.data = data;
    if (meta !== null) this.meta = meta;
  }
}

/**
 * Send a success response
 */
export const sendSuccess = (res, message, data = null, meta = null, statusCode = 200) => {
  const response = new ApiResponse(statusCode, message, data, meta);
  return res.status(statusCode).json(response);
};

/**
 * Send an error response
 */
export const sendError = (res, message, statusCode = 400, errors = null) => {
  const response = {
    success: false,
    statusCode,
    message,
  };
  if (errors) response.errors = errors;
  return res.status(statusCode).json(response);
};
