import { z } from 'zod';

export const schema = z.object({
  name: z.string().min(3, 'Name must e at least 3 characters'),
});
