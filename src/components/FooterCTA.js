import styles from './FooterCTA.module.css';

export default function FooterCTA() {
  return (
    <section className={styles.cta}>
      <h2>Ready to Build Your Next App?</h2>
      <p>Let's turn your idea into a high-impact mobile product. Get a free quote or schedule a call today!</p>
      <a href="/contact" className="btn">Schedule a Call</a>
    </section>
  );
} 