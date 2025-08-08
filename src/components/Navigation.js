'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navigation.module.css';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logoWrap}>
          <div className={styles.logoIcon}><span>A</span></div>
          <span className={styles.logoText}>AppCraft Studio</span>
        </Link>
        {/* Desktop Nav */}
        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                styles.navLink +
                (pathname === item.href ? ' ' + styles.active : '')
              }
            >
              {item.label}
            </Link>
          ))}
          <Link href="/quote" className={styles.quoteBtn}>
            Get Quote
          </Link>
        </div>
        {/* Mobile menu button */}
        <button
          className={styles.menuBtn}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg className={styles.menuIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {/* Mobile Nav */}
      {isOpen && (
        <div className={styles.mobileNav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                styles.mobileNavLink +
                (pathname === item.href ? ' ' + styles.active : '')
              }
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/quote"
            className={styles.mobileQuoteBtn}
            onClick={() => setIsOpen(false)}
          >
            Get Quote
          </Link>
        </div>
      )}
    </nav>
  );
} 