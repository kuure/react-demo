import { Link } from 'react-router';
import { site } from '../site.config';

export function NotFound() {
	return (
		<article className="prose">
			<title>{site.titleTemplate.replace('%s', 'Not found')}</title>
			<meta name="robots" content="noindex" />
			<h1>Page not found</h1>
			<p>
				<Link to="/">Back to the home page</Link>
			</p>
		</article>
	);
}
