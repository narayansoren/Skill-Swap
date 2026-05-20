import { z } from 'zod';

export const createRequestSchema = z.object({
  receiverId: z.string({ required_error: 'Receiver is required' }).min(1),
  offeredSkillId: z.string({ required_error: 'Offered skill is required' }).min(1),
  requestedSkillId: z.string({ required_error: 'Requested skill is required' }).min(1),
  message: z.string().max(500).optional().default(''),
});

export const updateSessionSchema = z.object({
  scheduledAt: z.string().optional(),
  meetingLink: z.string().url().optional().or(z.literal('')),
  sessionNote: z.string().max(1000).optional(),
  resources: z
    .array(
      z.object({
        title: z.string().max(100),
        url: z.string().url(),
      })
    )
    .optional(),
});
