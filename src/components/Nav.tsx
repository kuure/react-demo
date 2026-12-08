import { NavLink } from 'react-router';
import { nav } from '../content';

export function Nav() {
	return (
		<nav aria-label="Site">
			<ul className="nav-list">
				{nav.top.map(page => (
					<li key={page.slug}>
						<NavLink to={page.slug} end>
							{page.title}
						</NavLink>
					</li>
				))}
			</ul>

			{nav.sections.map(section => (
				<div key={section.key} className="nav-section">
					<h2 className="nav-heading">
						{section.index ? (
							<NavLink to={section.index.slug} end>
								{section.title}
							</NavLink>
						) : (
							section.title
						)}
					</h2>
					<ul className="nav-list">
						{section.pages.map(page => (
							<li key={page.slug}>
								<NavLink to={page.slug}>{page.title}</NavLink>
							</li>
						))}
					</ul>
				</div>
			))}
		</nav>
	);
}
