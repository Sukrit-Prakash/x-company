'use client'
import styles from './Navbar.module.css';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <Link href="/">
            <span className={styles.logoText}>RN</span>
            <span className={styles.logoSubtext}>Agency</span>
          </Link>
        </div>
        
        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
          <li><Link href="/services" className={styles.navLink}>Services</Link></li>
          <li><Link href="/projects" className={styles.navLink}>Projects</Link></li>
          <li><Link href="/about" className={styles.navLink}>About</Link></li>
          <li><Link href="/blog" className={styles.navLink}>Blog</Link></li>
          <li>
            <Link href="/contact" className={styles.ctaButton}>
              Get a Quote
            </Link>
          </li>
        </ul>

        <button 
          className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerOpen : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}