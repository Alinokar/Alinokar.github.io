import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// SITE_URL is set by the GitHub Actions workflow. For a custom domain, set the repository
// variable SITE_URL (Settings > Secrets and variables > Actions > Variables).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://USERNAME.github.io',
  base: '/', // a username.github.io repository is served from the domain root
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    // The remark/rehype processor is needed for KaTeX (math in notes and project pages).
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
