// import CSS that only applies to this component
import styles from './Footer.module.css';

// this function has a value passed to it
function Footer({ greeting }) {
	// automatically puts the year in the footer

	return (
		<footer className={styles.footerStyle}>
			<h1>Footer Component</h1>
			<p>{greeting}</p>
			<p>©{new Date().getFullYear()}</p>
		</footer>
	);
}
export default Footer;
