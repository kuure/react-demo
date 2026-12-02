// the "pages" are just react components
import About from './About.jsx';
import Home from './Home.jsx';
import NotFound from './NotFound.jsx';

// this is looped and parsed to define the routes
export const routes = [
	{
		path: '/react-demo/',
		element: <Home />,
		label: 'Home',
		end: true,
	},
	{
		path: '/react-demo/about',
		element: <About />,
		label: 'About',
	},
	{
		path: '*',
		element: <NotFound />,
	},
];
