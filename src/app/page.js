import Link from 'next/link';
import styles from './Home.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBg}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Craft Amazing
            <span className={styles.gradientText}>Mobile Apps</span>
          </h1>
          <p className={styles.heroSubtitle}>
            We build exceptional React Native applications that deliver seamless user experiences across iOS and Android platforms.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/quote" className={styles.btnPrimary}>
              Start Your Project
            </Link>
            <Link href="/portfolio" className={styles.btnSecondary}>
              View Our Work
            </Link>
          </div>
          <div className={styles.phoneMockupWrap}>
            <div className={styles.phoneMockup}>
              <div className={styles.phoneScreen}>
                <div className={styles.phoneScreenInner}>
                  <div className={styles.phoneIconWrap}>
                    <svg className={styles.phoneIcon} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                  <h3 className={styles.phoneTitle}>Your App Here</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className={styles.servicesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Expertise</h2>
          <p className={styles.sectionSubtitle}>
            From concept to deployment, we provide end-to-end mobile app development services.
          </p>
        </div>
        <div className={styles.servicesGrid}>
          {/* React Native Development */}
          <div className={styles.serviceCard + ' ' + styles.serviceCardBlue}>
            <div className={styles.serviceIconWrap}>
              <svg className={styles.serviceIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3 className={styles.serviceTitle}>React Native Development</h3>
            <p className={styles.serviceDesc}>
              Cross-platform mobile apps with native performance and shared codebase for iOS and Android.
            </p>
            <Link href="/services" className={styles.serviceLearnMore + ' ' + styles.textBlue}>
              Learn More &rarr;
            </Link>
          </div>
          {/* UI/UX Design */}
          <div className={styles.serviceCard + ' ' + styles.serviceCardPurple}>
            <div className={styles.serviceIconWrap}>
              <svg className={styles.serviceIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3 className={styles.serviceTitle}>UI/UX Design</h3>
            <p className={styles.serviceDesc}>
              Beautiful, intuitive interfaces that provide exceptional user experiences and drive engagement.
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
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <div className={styles.statValue + ' ' + styles.gradientText}>150+</div>
            <div className={styles.statLabel}>Apps Delivered</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue + ' ' + styles.gradientText}>98%</div>
            <div className={styles.statLabel}>Client Satisfaction</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue + ' ' + styles.gradientText}>5M+</div>
            <div className={styles.statLabel}>App Downloads</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue + ' ' + styles.gradientText}>24/7</div>
            <div className={styles.statLabel}>Support</div>
          </div>
        </div>
      </section>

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
