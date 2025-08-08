import styles from './services.module.css';

const services = [
  {
    title: 'React Native App Development',
    desc: 'Custom, high-performance mobile apps for iOS & Android, built with the latest React Native best practices.'
  },
  {
    title: 'UI/UX Design',
    desc: 'Beautiful, intuitive interfaces and user experiences that drive engagement and retention.'
  },
  {
    title: 'Backend & APIs',
    desc: 'Robust, scalable backend systems and seamless API integrations for your app.'
  },
  {
    title: 'App Maintenance',
    desc: 'Ongoing support, updates, and performance optimization to keep your app ahead.'
  },
  {
    title: 'Cross-Platform Consulting',
    desc: 'Expert advice and strategy for seamless cross-platform delivery and success.'
  },
];

export default function ServicesPage() {
  return (
    <main className={styles.main}>
      <h1>Our Services</h1>
      <div className={styles.grid}>
        {services.map((s, i) => (
          <section className={styles.card} key={i}>
            <h2>{s.title}</h2>
            <p>{s.desc}</p>
          </section>
        ))}
      </div>
    </main>
  );
} 