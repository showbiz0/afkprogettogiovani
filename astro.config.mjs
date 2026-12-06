import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    // Used for canonical URLs, social share tags and the sitemap.
    site: 'https://www.afkprogettogiovani.it',
    // The server serves every page as a folder (/chi-siamo/), so links use the slash too.
    trailingSlash: 'always',
    // Keep Astro 4's HTML compression: Astro 7's default ('jsx') drops the spaces
    // between inline elements, e.g. between a button's text and its icon.
    compressHTML: true,
    integrations: [
        sitemap({
            filter: (page) => !page.includes('/404'),
        }),
    ],
});
