import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { MdxPage } from './components/MdxPage';
import { NotFound } from './components/NotFound';
import { pages } from './content';

export default function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				{pages.map(page => (
					<Route
						key={page.slug}
						path={page.slug}
						element={<MdxPage page={page} />}
					/>
				))}
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	);
}
