import Image from 'next/image';
import Link from 'next/link';
import styles from './About.module.css';

export default function About() {
  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Co-Founder',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Former Google engineer with 10+ years in mobile development and startup leadership.'
    },
    {
      name: 'Michael Chen',
      role: 'CTO & Co-Founder',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'React Native expert and full-stack developer with expertise in scalable architectures.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Design',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Award-winning UX designer specializing in mobile interfaces and user research.'
    },
    {
      name: 'David Kim',
      role: 'Lead Developer',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Senior React Native developer with expertise in performance optimization and testing.'
    }
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions.',
      icon: (
        <svg className={styles.valueIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    },
    {
      title: 'Quality',
      description: 'We maintain the highest standards in code quality and user experience.',
      icon: (
        <svg className={styles.valueIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      title: 'Collaboration',
      description: 'We work closely with clients as partners in their success journey.',
      icon: (
        <svg className={styles.valueIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.996 2.996 0 0 0 17.5 7c-.8 0-1.54.37-2.01.99L14 10.5v8c0 .55-.45 1-1 1s-1-.45-1-1v-6.5c0-.28-.22-.5-.5-.5s-.5.22-.5.5V19c0 1.1.9 2 2 2h6z"/>
        </svg>
      )
    },
    {
      title: 'Transparency',
      description: 'We believe in open communication and honest project management.',
      icon: (
        <svg className={styles.valueIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      )
    }
  ];

  const milestones = [
    { year: '2018', title: 'Company Founded', description: 'Started with a vision to create exceptional mobile experiences' },
    { year: '2019', title: 'First Major Client', description: 'Delivered our first enterprise-level React Native application' },
    { year: '2020', title: 'Team Expansion', description: 'Grew to 15 team members and opened our design studio' },
    { year: '2021', title: '100th App Milestone', description: 'Celebrated delivering our 100th mobile application' },
    { year: '2022', title: 'Industry Recognition', description: 'Won "Best Mobile Development Agency" award' },
    { year: '2023', title: 'Global Expansion', description: 'Opened offices in three new countries' },
    { year: '2024', title: 'Innovation Lab', description: 'Launched R&D division focusing on emerging technologies' }
  ];

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContainer}>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.heroTitle}>
                About <span className={styles.gradientText}>AppCraft Studio</span>
              </h1>
              <p className={styles.heroSubtitle}>
                We're a passionate team of mobile app developers, designers, and strategists dedicated to creating exceptional digital experiences that drive business growth.
              </p>
              <div className={styles.heroStatsGrid}>
                <div>
                  <div className={styles.heroStatValue + ' ' + styles.gradientText}>2018</div>
                  <div className={styles.heroStatLabel}>Founded</div>
                </div>
                <div>
                  <div className={styles.heroStatValue + ' ' + styles.gradientText}>150+</div>
                  <div className={styles.heroStatLabel}>Apps Delivered</div>
                </div>
                <div>
                  <div className={styles.heroStatValue + ' ' + styles.gradientText}>50+</div>
                  <div className={styles.heroStatLabel}>Happy Clients</div>
                </div>
                <div>
                  <div className={styles.heroStatValue + ' ' + styles.gradientText}>25+</div>
                  <div className={styles.heroStatLabel}>Team Members</div>
                </div>
              </div>
            </div>
            <div className={styles.heroImageWrap}>
              <div className={styles.heroImageBg}>
                <Image
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Team working"
                  fill
                  className={styles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={styles.missionSection}>
        <div className={styles.missionGrid}>
          <div className={styles.missionCard + ' ' + styles.missionCardBlue}>
            <div className={styles.missionIconWrap}>
              <svg className={styles.missionIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3 className={styles.missionTitle}>Our Mission</h3>
            <p className={styles.missionDesc}>
              To empower businesses with innovative mobile solutions that enhance user experiences and drive digital transformation in an increasingly mobile-first world.
            </p>
          </div>
          <div className={styles.missionCard + ' ' + styles.missionCardPurple}>
            <div className={styles.missionIconWrap}>
              <svg className={styles.missionIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <h3 className={styles.missionTitle}>Our Vision</h3>
            <p className={styles.missionDesc}>
              To be the leading React Native development agency, recognized for delivering world-class mobile applications that set new standards for quality and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.valuesSection}>
        <div className={styles.valuesHeader}>
          <h2 className={styles.valuesTitle}>Our Values</h2>
          <p className={styles.valuesSubtitle}>
            The principles that guide everything we do and shape our company culture.
          </p>
        </div>
        <div className={styles.valuesGrid}>
          {values.map((value, index) => (
            <div key={index} className={styles.valueCard}>
              <div className={styles.valueIconWrap}>{value.icon}</div>
              <h3 className={styles.valueTitle}>{value.title}</h3>
              <p className={styles.valueDesc}>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className={styles.teamSection}>
        <div className={styles.teamHeader}>
          <h2 className={styles.teamTitle}>Meet Our Team</h2>
          <p className={styles.teamSubtitle}>
            Talented professionals who bring passion, expertise, and creativity to every project.
          </p>
        </div>
        <div className={styles.teamGrid}>
          {team.map((member, index) => (
            <div key={index} className={styles.teamCard}>
              <div className={styles.teamImageWrap}>
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className={styles.teamImage}
                />
              </div>
              <h3 className={styles.teamName}>{member.name}</h3>
              <p className={styles.teamRole}>{member.role}</p>
              <p className={styles.teamBio}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.timelineHeader}>
          <h2 className={styles.timelineTitle}>Our Journey</h2>
          <p className={styles.timelineSubtitle}>
            Key milestones in our growth and evolution as a leading mobile development agency.
          </p>
        </div>
        <div className={styles.timelineGrid}>
          {milestones.map((milestone, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineYear + ' ' + styles.gradientText}>{milestone.year}</div>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3 className={styles.timelineItemTitle}>{milestone.title}</h3>
                <p className={styles.timelineItemDesc}>{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Work With Us?</h2>
          <p className={styles.ctaSubtitle}>
            Join the growing list of successful businesses that trust us with their mobile app development needs.
          </p>
          <div className={styles.ctaCtas}>
            <Link href="/quote" className={styles.ctaBtnPrimary}>
              Get Started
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