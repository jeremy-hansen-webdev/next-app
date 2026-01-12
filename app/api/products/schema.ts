import { z } from 'zod';

export const schema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  price: z.number().gt(0, 'Price must be greater then 0').lt(100, 'Price must be less then 100'),
});
