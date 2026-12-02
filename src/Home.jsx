const page = import.meta.glob('/md/hello.md');

function Home() {
	console.log(Object.values(page));
	return <h1>Home Page</h1>;
}

export default Home;
