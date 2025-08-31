import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string(),
    group: z.string(),
    tags: z.array(z.string()),
    cover: z.string().optional(),
    link: z.string().url(),
    date: z.string(),
    description: z.string(),
    featured: z.boolean().default(false),
    likes: z.number().default(0),
    comments: z.array(z.object({
      author: z.string(),
      content: z.string(),
      date: z.string()
    })).default([])
  })
});

export const collections = {
  projects
};