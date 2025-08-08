import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>Build World-Class Apps with <span>React Native Experts</span></h1>
        <p>We help startups & enterprises launch stunning, high-performance mobile apps—fast.</p>
        <a href="/contact" className="btn">Get a Free Quote</a>
      </div>
    </section>
  );
} 