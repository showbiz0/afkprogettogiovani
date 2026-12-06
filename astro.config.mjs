import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    // Used for canonical URLs, social share tags and the sitemap.
    site: 'https://www.afkprogettogiovani.it',
    // The server serves every page as a folder (/chi-siamo/), so links use the slash too.
    trailingSlash: 'always',
    integrations: [
        sitemap({
            filter: (page) => !page.includes('/404'),
        }),
    ],
});
