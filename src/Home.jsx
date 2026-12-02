import Markdown from 'react-markdown';
import content from '/md/hello.md?raw';

function Home() {
	return <Markdown>{content}</Markdown>;
}

export default Home;
