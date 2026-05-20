import { z } from 'zod';

export const createReviewSchema = z.object({
  sessionId: z.string({ required_error: 'Session ID is required' }).min(1),
  reviewedUserId: z.string({ required_error: 'Reviewed user is required' }).min(1),
  rating: z
    .number({ required_error: 'Rating is required' })
    .int()
    .min(1, 'Rating must be at least 1')
    .max(5, 'Rating cannot exceed 5'),
  feedback: z.string().max(600).optional().default(''),
});
