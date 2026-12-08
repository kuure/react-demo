import type { Page } from '../content';
import { site } from '../site.config';

/**
 * react 19 hoists <title>, <meta> and <link> into <head> from anywhere.
 * (on react 18, use react-helmet-async instead.)
 */
export function PageHead({ page }: { page: Page }) {
	const title =
		page.slug === '/'
			? site.title
			: site.titleTemplate.replace('%s', page.title);
	const description = page.description ?? site.description;
	const url = new URL(page.slug, site.url).toString();
	const image = new URL(site.ogImage, site.url).toString();

	return (
		<>
			<title>{title}</title>
			<meta name="description" content={description} />
			<meta name="author" content={site.author} />
			<meta property="og:type" content="website" />
			<meta property="og:site_name" content={site.title} />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:url" content={url} />
			<meta property="og:image" content={image} />
			<meta property="og:locale" content={site.locale} />
			{page.draft && <meta name="robots" content="noindex" />}
		</>
	);
}
