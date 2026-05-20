import { z } from 'zod';

export const createReportSchema = z.object({
  reportedUser: z.string({ required_error: 'Reported user is required' }).min(1),
  reportType: z.enum(
    ['spam', 'harassment', 'fake_profile', 'inappropriate_content', 'other'],
    { required_error: 'Report type is required' }
  ),
  description: z
    .string({ required_error: 'Description is required' })
    .min(10, 'Please provide more detail')
    .max(1000),
});
