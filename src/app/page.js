'use client'
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './Home.module.css';
import ProcessSection from './ProcessSection';



function StatCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // assuming ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer); // stop timer when target reached
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className={styles.statValue + " " + styles.gradientText}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Home() {
  const textRef = useRef(null);
  const visualRef = useRef(null);
  const [textVisible, setTextVisible] = useState(false);
  const [visualVisible, setVisualVisible] = useState(false);
  const [count, setCount] = useState(0);

  // your existing IntersectionObserver for textRef + visualRef
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === textRef.current) setTextVisible(true);
            if (entry.target === visualRef.current) setVisualVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (textRef.current) observer.observe(textRef.current);
    if (visualRef.current) observer.observe(visualRef.current);

    return () => observer.disconnect();
  }, []);

  // your existing counter for the days visual
  useEffect(() => {
    if (visualVisible && count === 0) {
      let start = 0;
      const end = 23;
      const duration = 1500; // ms
      const stepTime = Math.abs(Math.floor(duration / end)) || 20;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [visualVisible]);

  // NEW: small global observer to animate elements with .fade-in and stagger children for .stagger
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.fade-in'));

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('visible');

            if (el.classList.contains('stagger')) {
              const children = Array.from(el.children);
              children.forEach((child, i) => {
                // inline delay per child so they stagger
                child.style.transitionDelay = `${i * 90}ms`;
                child.classList.add('child-visible');
              });
            }

            observer.unobserve(el); // animate once
          }
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);
  

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
      <div className={styles.heroBg}></div>
      
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          We Create Digital Experiences
          <span className={styles.gradientText}>That Convert</span>
        </h1>
        
        <p className={styles.heroSubtitle}>
          Transform your business with cutting-edge web development, stunning design, 
          and data-driven marketing strategies that deliver measurable results.
        </p>
        
        <div className={styles.heroCtas}>
          <a href="/contact" className={styles.btnPrimary}>
            Start Your Project
          </a>
          <a href="/portfolio" className={styles.btnSecondary}>
            View Our Work
          </a>
        </div>
        
        <div className={styles.phoneMockupWrap}>
          <div className={styles.phoneMockup}>
            <div className={styles.phoneScreen}>
              <div className={styles.phoneScreenInner}>
                <div className={styles.phoneIconWrap}>
                  <svg className={styles.phoneIcon} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>
                <h3 className={styles.phoneTitle}>Growth Analytics</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Services Preview */}
      <section className={`${styles.servicesSection} fade-in`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Expertise</h2>
          <p className={styles.sectionSubtitle}>
            From concept to deployment, we providedevelopment services.
          </p>
        </div>
        <div className={`${styles.servicesGrid} stagger`}>
          {/* React Native Development */}
          <div className={styles.serviceCard + ' ' + styles.serviceCardBlue}>
            <div className={styles.serviceIconWrap}>
              <svg className={styles.serviceIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3 className={styles.serviceTitle}>Mobile Application Development using React Native</h3>
            <p className={styles.serviceDesc}>
              Cross-platform mobile apps with native performance and shared codebase for iOS and Android.
            </p>
            <Link href="/services" className={styles.serviceLearnMore + ' ' + styles.textBlue}>
              Learn More &rarr;
            </Link>
          </div>

          {/* Web Development */}
          <div className={styles.serviceCard + ' ' + styles.serviceCardPurple}>
            <div className={styles.serviceIconWrap}>
              <svg className={styles.serviceIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3 className={styles.serviceTitle}>Web Development</h3>
            <p className={styles.serviceDesc}>
              Responsive websites and web applications using Next.js, React, and cutting-edge frameworks.
            </p>
            <Link href="/services" className={styles.serviceLearnMore + ' ' + styles.textPurple}>
              Learn More &rarr;
            </Link>
          </div>

          {/* Backend Development */}
          <div className={styles.serviceCard + ' ' + styles.serviceCardGreen}>
            <div className={styles.serviceIconWrap}>
              <svg className={styles.serviceIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
              </svg>
            </div>
            <h3 className={styles.serviceTitle}>Backend Development</h3>
            <p className={styles.serviceDesc}>
              Scalable server solutions, APIs, and cloud infrastructure to power your mobile applications.
            </p>
            <Link href="/services" className={styles.serviceLearnMore + ' ' + styles.textGreen}>
              Learn More &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`${styles.statsSection} fade-in`}>
        <div className={`${styles.statsGrid} stagger`}>
          <div className={styles.statItem}>
            <StatCounter target={10} suffix="+" />
            <div className={styles.statLabel}>Apps Delivered</div>
          </div>
          <div className={styles.statItem}>
            <StatCounter target={98} suffix="%" />
            <div className={styles.statLabel}>Client Satisfaction</div>
          </div>
          <div className={styles.statItem}>
            <StatCounter target={10000} suffix="+" />
            <div className={styles.statLabel}>App Downloads</div>
          </div>
          <div className={styles.statItem}>
            <StatCounter target={24} suffix="/7" />
            <div className={styles.statLabel}>Support</div>
          </div>
        </div>
      </section>

      {/* MVP Section */}
      <section className={`${styles.mvpsection} fade-in`}>
        <div className="container">
          <div className={styles.mvpcontent}>
            <div
              ref={textRef}
              className={`${styles.mvptext} ${textVisible ? styles.visible : ''}`}
            >
              <h2>Why 23 Days?</h2>
              <p>
                Our battle-tested process breaks down complex development into manageable sprints.
                We focus on core features first, iterate quickly, and deliver a functional product
                that you can test with real users.
              </p>
              <ul>
                <li>✅ Week 1: Planning & Architecture</li>
                <li>✅ Week 2-3: Core Development</li>
                <li>✅ Week 4: Testing & Deployment</li>
              </ul>
            </div>

            <div
              ref={visualRef}
              className={`${styles.mvpvisual} ${visualVisible ? styles.visible : ''}`}
            >
              <div className={styles.dayscounter}>{count}</div>
              <p style={{ fontSize: '1.1rem', marginTop: '3rem' }}>
                From concept to deployed MVP
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section with fade-in wrapper for staggering */}
      <div className="fade-in stagger">
        <ProcessSection />
      </div>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Build Your Dream App?</h2>
          <p className={styles.ctaSubtitle}>
            Let's discuss your project and turn your ideas into a successful mobile application.
          </p>
          <div className={styles.ctaCtas}>
            <Link href="/quote" className={styles.ctaBtnPrimary}>
              Get Free Quote
            </Link>
            <Link href="/contact" className={styles.ctaBtnSecondary}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
