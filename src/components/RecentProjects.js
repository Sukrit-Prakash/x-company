import styles from './RecentProjects.module.css';

const projects = [
  {
    image: '/public/globe.svg',
    title: 'Fintech Wallet',
    features: ['Biometric Login', 'Instant Transfers', 'Spending Analytics'],
    tech: ['React Native', 'Node.js', 'AWS'],
    impact: 'Increased user retention by 30% in 6 months.'
  },
  {
    image: '/public/window.svg',
    title: 'Health Tracker',
    features: ['Real-time Sync', 'Wearable Integration', 'Push Notifications'],
    tech: ['React Native', 'Firebase'],
    impact: 'Doubled daily active users after launch.'
  },
  {
    image: '/public/file.svg',
    title: 'E-Commerce App',
    features: ['One-Click Checkout', 'Live Chat', 'Personalized Offers'],
    tech: ['React Native', 'GraphQL', 'Stripe'],
    impact: 'Boosted sales conversion by 22%.'
  },
];

export default function RecentProjects() {
  return (
    <section className={styles.projects}>
      <h2>Recent Projects</h2>
      <div className={styles.grid}>
        {projects.map((p, i) => (
          <div className={styles.card} key={i}>
            <img src={p.image} alt={p.title} className={styles.img} />
            <h3>{p.title}</h3>
            <ul className={styles.features}>
              {p.features.map((f, j) => <li key={j}>{f}</li>)}
            </ul>
            <div className={styles.tech}>{p.tech.join(' • ')}</div>
            <div className={styles.impact}>{p.impact}</div>
          </div>
        ))}
      </div>
    </section>
  );
} 