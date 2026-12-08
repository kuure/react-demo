import type { MDXProps } from 'mdx/types';
import type { JSX } from 'react';

/** the yaml frontmatter fields a page may set. all optional. */
export interface Frontmatter {
	title?: string;
	order?: number;
	description?: string;
	/** excluded from production builds. */
	draft?: boolean;
	/** routed, but not listed in the nav or prev/next. */
	hidden?: boolean;
}

export interface Page {
	/** url path, e.g. '/guides/install'. */
	slug: string;
	/** first folder under content/, or null for top-level files. */
	section: string | null;
	/** true for a folder's index.mdx, the section's landing page. */
	isIndex: boolean;
	title: string;
	order: number;
	description?: string;
	draft: boolean;
	hidden: boolean;
	Component: (props: MDXProps) => JSX.Element;
}

export interface NavSection {
	key: string;
	/** the section's index page, if it has one. */
	index?: Page;
	title: string;
	order: number;
	pages: Page[];
}

type MdxModule = {
	default: Page['Component'];
	frontmatter?: Frontmatter;
};

// every .mdx under /content, compiled to a component at build time.
// eager: true bundles them all up front; see readme for code-splitting.
const modules = import.meta.glob<MdxModule>('/content/**/*.mdx', {
	eager: true,
});

function toSlug(path: string): string {
	const slug = path
		.replace(/^\/content/, '')
		.replace(/\.mdx$/, '')
		.replace(/\/index$/, '');
	return slug === '' ? '/' : slug;
}

function titleFromSlug(slug: string): string {
	const last = slug.split('/').filter(Boolean).pop() ?? 'Home';
	return last.replace(/[-_]/g, ' ').replace(/^\w/, c => c.toUpperCase());
}

const byOrder = (
	a: { order: number; title: string },
	b: { order: number; title: string }
) => a.order - b.order || a.title.localeCompare(b.title);

export const pages: Page[] = Object.entries(modules)
	.map(([path, mod]): Page => {
		const fm = mod.frontmatter ?? {};
		const slug = toSlug(path);
		const segments = path.replace(/^\/content\//, '').split('/');
		const isIndex = path.endsWith('/index.mdx');
		return {
			slug,
			section: segments.length > 1 ? segments[0] : null,
			isIndex,
			title: fm.title ?? titleFromSlug(slug),
			order: fm.order ?? 999,
			description: fm.description,
			draft: fm.draft ?? false,
			hidden: fm.hidden ?? false,
			Component: mod.default,
		};
	})
	.filter(p => !(import.meta.env.PROD && p.draft))
	.sort(byOrder);

/** Top-level pages plus one level of folder sections, each sorted by `order`. */
export function buildNav(): { top: Page[]; sections: NavSection[] } {
	const visible = pages.filter(p => !p.hidden);
	const top = visible.filter(p => p.section === null);

	const map = new Map<string, NavSection>();
	for (const page of visible) {
		if (page.section === null) continue;
		const section =
			map.get(page.section) ??
			({
				key: page.section,
				title: titleFromSlug(page.section),
				order: 999,
				pages: [],
			} as NavSection);
		if (page.isIndex) {
			section.index = page;
			section.title = page.title;
			section.order = page.order;
		} else {
			section.pages.push(page);
		}
		map.set(page.section, section);
	}

	return { top, sections: [...map.values()].sort(byOrder) };
}

export const nav = buildNav();

/** Pages in the order they appear in the nav, for prev/next links. */
export const readingOrder: Page[] = [
	...nav.top,
	...nav.sections.flatMap(s => (s.index ? [s.index, ...s.pages] : s.pages)),
];
