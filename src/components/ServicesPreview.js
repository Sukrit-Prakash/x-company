import styles from './ServicesPreview.module.css';

const services = [
  { icon: '📱', title: 'React Native App Development', desc: 'Custom, high-performance mobile apps for iOS & Android.' },
  { icon: '🎨', title: 'UI/UX Design', desc: 'Beautiful, intuitive interfaces that delight users.' },
  { icon: '🔗', title: 'Backend & APIs', desc: 'Robust, scalable backend systems and API integrations.' },
  { icon: '🔧', title: 'App Maintenance', desc: 'Ongoing support, updates, and performance optimization.' },
  { icon: '🌐', title: 'Cross-Platform Consulting', desc: 'Expert advice for seamless cross-platform delivery.' },
];

export default function ServicesPreview() {
  return (
    <section className={styles.services}>
      <h2>Our Services</h2>
      <div className={styles.grid}>
        {services.map((s, i) => (
          <div className={styles.card} key={i}>
            <div className={styles.icon}>{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
} 