import styles from './Testimonials.module.css';

const testimonials = [
  { quote: 'The RN Agency team delivered our app on time and exceeded our expectations. Highly recommended!', name: 'Sarah L.', company: 'Fintech Startup' },
  { quote: 'Their expertise in React Native is unmatched. We saw a huge boost in user engagement.', name: 'James K.', company: 'HealthTech Co.' },
  { quote: 'Professional, responsive, and truly partners in our success.', name: 'Priya S.', company: 'E-Commerce Platform' },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <h2>What Our Clients Say</h2>
      <div className={styles.grid}>
        {testimonials.map((t, i) => (
          <div className={styles.card} key={i}>
            <blockquote>“{t.quote}”</blockquote>
            <div className={styles.client}>
              <span className={styles.name}>{t.name}</span>
              <span className={styles.company}>{t.company}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
} 