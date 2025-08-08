import styles from './Navbar.module.css';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}><Link href="/">RN Agency</Link></div>
      <ul className={styles.navLinks}>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/projects">Projects</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/blog">Blog</Link></li>
        <li><Link href="/contact"><button className="btn">Get a Quote</button></Link></li>
      </ul>
    </nav>
  );
} 