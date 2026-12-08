import type { MDXComponents } from 'mdx/types';
import type { ComponentPropsWithoutRef } from 'react';
import { Link } from 'react-router';
import { Callout } from './components/Callout';

/** Internal links (starting with '/') use client-side routing; others open in a new tab. */
function SmartLink({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) {
	if (href.startsWith('/')) return <Link to={href} {...props} />;
	if (href.startsWith('#')) return <a href={href} {...props} />;
	return <a href={href} target="_blank" rel="noreferrer" {...props} />;
}

/**
 * passed to every mdx page. overrides html elements markdown produces,
 * and makes custom components usable in .mdx files without importing them.
 */
export const mdxComponents: MDXComponents = {
	a: SmartLink,
	Callout,
};
