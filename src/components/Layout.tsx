import { Link, Outlet } from 'react-router';
import { site } from '../site.config';
import { Nav } from './Nav';

export function Layout() {
	return (
		<div className="layout">
			<header className="header">
				<Link to="/" className="brand">
					{site.title}
				</Link>
				<a href={site.social.github} target="_blank" rel="noreferrer">
					GitHub
				</a>
			</header>
			<aside className="sidebar">
				<Nav />
			</aside>
			<main className="main">
				<Outlet />
			</main>
			<footer className="footer">{site.footer}</footer>
		</div>
	);
}
