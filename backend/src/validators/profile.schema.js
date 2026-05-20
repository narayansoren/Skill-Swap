import { z } from 'zod';

export const updateProfileSchema = z.object({
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  availability: z
    .array(z.enum(['weekdays', 'weekends', 'mornings', 'evenings', 'flexible']))
    .optional(),
  experienceLevel: z
    .enum(['beginner', 'intermediate', 'advanced', 'expert'])
    .optional(),
  canTeachSkills: z.array(z.string()).optional(),
  wantToLearnSkills: z.array(z.string()).optional(),
  onlineMode: z.boolean().optional(),
  socialLinks: z
    .object({
      github: z.string().url().optional().or(z.literal('')),
      linkedin: z.string().url().optional().or(z.literal('')),
      twitter: z.string().url().optional().or(z.literal('')),
      website: z.string().url().optional().or(z.literal('')),
    })
    .optional(),
});
