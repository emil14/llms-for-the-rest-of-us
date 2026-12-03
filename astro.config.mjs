import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

const deployToPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: deployToPages ? 'https://emil14.github.io' : undefined,
  base: deployToPages ? '/llms-for-the-rest-of-us' : '/',
  integrations: [mdx()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
