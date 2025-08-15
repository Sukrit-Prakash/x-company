"use client";
import { useEffect, useRef } from "react";
import styles from "./ProcessSection.module.css";

const steps = [
  {
    number: "1",
    title: "Discovery",
    description:
      "We understand your vision, target audience, and business requirements.",
  },
  {
    number: "2",
    title: "Planning",
    description:
      "Create detailed specifications, wireframes, and technical architecture.",
  },
  {
    number: "3",
    title: "Development",
    description:
      "Build your product using agile methodology with regular updates.",
  },
  {
    number: "4",
    title: "Launch",
    description:
      "Deploy your MVP and provide ongoing support for iterations.",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // entry.target.classList.add(styles.visible);
            const steps = entry.target.querySelectorAll(`.${styles.step}`);
          steps.forEach((step, i) => {
            setTimeout(() => {
              step.classList.add(styles.visible);
            }, i * 400); // delay 0.4s per step
          });

          }
        });
      },
      { threshold: 0.2 }
    );

    // const stepsElements = sectionRef.current.querySelectorAll(`.${styles.step}`);
    // stepsElements.forEach((step) => observer.observe(step));

    if (sectionRef.current) {
    observer.observe(sectionRef.current);
  }

    return () => observer.disconnect();
  }, []);

  return (
 
  <section className={styles.process} ref={sectionRef}>
    <div className={styles.container}>
      <h2 className={styles.sectionTitle}>Our Process</h2>
      <div className={styles.processSteps}>
        {steps.map((step, index) => (
          <div key={index} className={styles.step}>
            <div className={styles.stepNumber}>{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>


  );
}
