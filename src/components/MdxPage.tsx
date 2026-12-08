import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { readingOrder, type Page } from '../content';
import { mdxComponents } from '../mdx-components';
import { PageHead } from './PageHead';

export function MdxPage({ page }: { page: Page }) {
	const { Component } = page;
	const { pathname } = useLocation();

	useEffect(() => window.scrollTo(0, 0), [pathname]);

	const i = readingOrder.findIndex(p => p.slug === page.slug);
	const prev = i > 0 ? readingOrder[i - 1] : undefined;
	const next =
		i >= 0 && i < readingOrder.length - 1 ? readingOrder[i + 1] : undefined;

	return (
		<>
			<PageHead page={page} />
			<article className="prose">
				{page.draft && (
					<p className="draft-banner">Draft: hidden in production</p>
				)}
				<Component components={mdxComponents} />
			</article>
			{(prev || next) && (
				<nav className="pager" aria-label="Pagination">
					{prev ? <Link to={prev.slug}>← {prev.title}</Link> : <span />}
					{next && <Link to={next.slug}>{next.title} →</Link>}
				</nav>
			)}
		</>
	);
}
