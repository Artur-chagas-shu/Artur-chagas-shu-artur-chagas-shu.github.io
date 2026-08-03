import { aboutData } from '../../data/portfolioData';
import styles from './About.module.scss';

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>01.</span>
          <h2 className={styles.sectionTitle}>Sobre Mim</h2>
          <div className={styles.titleLine}></div>
        </div>

        <div className={styles.content}>
          <div className={styles.textContent}>
            {aboutData.paragraphs.map((paragraph, index) => (
              <p key={index} className={styles.paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className={styles.statsGrid}>
            {aboutData.stats.map((stat, index) => (
              <div key={index} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;