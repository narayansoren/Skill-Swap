/**
 * Build pagination options for mongoose-paginate-v2
 */
export const getPaginationOptions = (query) => {
  const page = Math.max(parseInt(query.page) || 1, 1);
  const limit = Math.min(parseInt(query.limit) || 10, 50);
  return { page, limit, lean: true };
};

/**
 * Build pagination metadata from paginate result
 */
export const buildPaginationMeta = (result) => ({
  total: result.totalDocs,
  page: result.page,
  limit: result.limit,
  totalPages: result.totalPages,
  hasNextPage: result.hasNextPage,
  hasPrevPage: result.hasPrevPage,
});
