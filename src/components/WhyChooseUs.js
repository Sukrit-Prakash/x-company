import styles from './WhyChooseUs.module.css';

const points = [
  { icon: '⚡', title: 'Fast Delivery', desc: 'Agile teams and proven processes for rapid launches.' },
  { icon: '🛡️', title: 'Quality & Security', desc: 'Rigorous testing and best practices for robust, secure apps.' },
  { icon: '🤝', title: 'Partnership Approach', desc: 'We collaborate closely to ensure your business goals are met.' },
  { icon: '💡', title: 'Tech Expertise', desc: 'Cutting-edge solutions from React Native specialists.' },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.why}>
      <h2>Why Choose Us?</h2>
      <div className={styles.grid}>
        {points.map((p, i) => (
          <div className={styles.card} key={i}>
            <div className={styles.icon}>{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
} 