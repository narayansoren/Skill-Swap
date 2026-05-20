import { z } from 'zod';

export const createCategorySchema = z.object({
  name: z
    .string({ required_error: 'Category name is required' })
    .min(2)
    .max(50),
  icon: z.string().max(10).optional().default('📚'),
  description: z.string().max(200).optional().default(''),
});

export const updateCategorySchema = z.object({
  name: z.string().min(2).max(50).optional(),
  icon: z.string().max(10).optional(),
  description: z.string().max(200).optional(),
  isActive: z.boolean().optional(),
});
