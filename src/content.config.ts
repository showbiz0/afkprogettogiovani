import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The content files stay in src/content/ (Pages CMS edits them there).
const eventsCollection = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        text: z.string(),
        date: z.coerce.date(),
        place: z.string(),
        gallery: z.array(image()).default([])
    })
});
// The single "next event" shown on the home page and on /eventi.
// Edited from the CMS; `enabled: false` shows the "in arrivo" message instead.
const upcomingCollection = defineCollection({
    loader: glob({ pattern: 'next.yml', base: './src/content/upcoming' }),
    schema: ({ image }) => z.object({
        enabled: z.boolean().default(false),
        title: z.string().optional(),
        text: z.string().optional(),
        url: z.string().optional(),
        date1: z.string().optional(),
        date2: z.string().optional(),
        date3: z.string().optional(),
        place: z.string().optional(),
        image: image().optional(),
        alt: z.string().optional()
    })
});
// The "Dicono di noi" cards, in display order. Edited from the CMS.
const testimonialsCollection = defineCollection({
    loader: glob({ pattern: 'list.yml', base: './src/content/testimonials' }),
    schema: ({ image }) => z.object({
        items: z.array(z.object({
            title: z.string(),
            text: z.string(),
            url: z.string(),
            logo: image().optional(),
            alt: z.string().optional()
        })).default([])
    })
});
// The /link/ page (link in bio). The next event, when switched on, is added on top automatically.
const LINK_ICONS = ['website', 'instagram', 'facebook', 'youtube', 'tiktok', 'whatsapp', 'email', 'ticket', 'link'] as const;
const linksCollection = defineCollection({
    loader: glob({ pattern: 'links.yml', base: './src/content/links' }),
    schema: ({ image }) => z.object({
        subtitle: z.string().optional(),
        cover: image().optional(),
        // Special links shown right after the next event (e.g. a form, a fundraiser).
        featured: z.array(z.object({
            title: z.string(),
            subtitle: z.string().optional(),
            url: z.string(),
            image: image().optional(),
        })).nullish().transform((items) => items ?? []),
        // The usual links (website, socials...).
        links: z.array(z.object({
            title: z.string(),
            url: z.string(),
            icon: z.enum(LINK_ICONS).catch('link'),
        })).nullish().transform((items) => items ?? []),
    })
});
// Export a single `collections` object to register your collection(s)
export const collections = {
    events: eventsCollection,
    upcoming: upcomingCollection,
    testimonials: testimonialsCollection,
    links: linksCollection,
};
