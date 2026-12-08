import mdx from '@mdx-js/rollup';
import react from '@vitejs/plugin-react';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { defineConfig } from 'vite';

export default defineConfig({
	// set this if the site is served from a subpath, e.g. '/docs/'.
	// read at runtime as import.meta.env.base_url.
	base: '/',
	plugins: [
		{
			enforce: 'pre',
			...mdx({
				remarkPlugins: [
					// parses the --- yaml --- block
					remarkFrontmatter,
					// exposes it as `export const frontmatter`
					remarkMdxFrontmatter,
					// tables, task lists, strikethrough
					remarkGfm,
				],
			}),
		},
		// include .mdx so edits to content hot-reload
		react({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
	],
});
