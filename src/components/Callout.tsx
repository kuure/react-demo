import type { ReactNode } from 'react';

type Props = {
	type?: 'info' | 'warning' | 'tip';
	title?: string;
	children: ReactNode;
};

export function Callout({ type = 'info', title, children }: Props) {
	return (
		<aside className={`callout callout-${type}`}>
			{title && <strong className="callout-title">{title}</strong>}
			<div>{children}</div>
		</aside>
	);
}
