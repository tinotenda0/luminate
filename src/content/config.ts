import { defineCollection, z } from 'astro:content';

const watches = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    calibre: z.string(),
    category: z.string(),
    price: z.string(),
    description: z.string(),
    movement: z.string(),
    complications: z.array(z.string()),
    diameter: z.string(),
    reserve: z.string(),
    image: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    publishedAt: z.coerce.date(),
  }),
});

export const collections = { watches };
