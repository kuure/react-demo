/**
 * site-wide metadata: the single source of truth.
 * page frontmatter overrides these values where it sets its own.
 */
export const site = {
	title: 'React Test',
	description: 'React Starter Thinger',
	/** `%s` is replaced with the page title. */
	get titleTemplate() {
		return `%s · ${this.title}`;
	},

	/** absolute origin, differs per environment, so it comes from .env files. */
	url: import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173',
	locale: 'en',
	author: 'kuure',
	ogImage: '/og-default.png',
	social: {
		github: 'https://github.com/kuure/',
	},
	footer: `© ${new Date().getFullYear()}`,
} as const;

export type SiteConfig = typeof site;
