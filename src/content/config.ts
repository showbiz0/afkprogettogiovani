// Import utilities from `astro:content`
import { z, defineCollection } from 'astro:content';
// Define a `type` and `schema` for each collection
const eventsCollection = defineCollection({
    type: 'content',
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
    type: 'data',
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
    type: 'data',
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
// Export a single `collections` object to register your collection(s)
export const collections = {
    events: eventsCollection,
    upcoming: upcomingCollection,
    testimonials: testimonialsCollection,
};
