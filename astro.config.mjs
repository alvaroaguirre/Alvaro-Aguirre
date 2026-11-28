// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import patchLegacy from './scripts/patch-legacy.mjs';

export default defineConfig({
  site: 'https://alvaroaguirre.com',
  // Generate /blog/post.html (not /blog/post/) so the old 2020 URLs keep working.
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [sitemap(), patchLegacy()],
  redirects: {
    '/useful_useless': '/interests',
  },
  markdown: {
    processor: unified({
      // posts use $$...$$ for maths, so a lone $ (prices) stays plain text
      remarkPlugins: [[remarkMath, { singleDollarTextMath: false }]],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
