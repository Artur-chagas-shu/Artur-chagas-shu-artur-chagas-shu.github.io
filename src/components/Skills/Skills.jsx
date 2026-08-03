import { useState } from 'react';
import { skillsData } from '../../data/portfolioData';
import styles from './Skills.module.scss';

const categories = [
  { key: 'linguagens', label: 'Linguagens' },
  { key: 'frontend', label: 'Front-end' },
  { key: 'backend', label: 'Back-end' },
  { key: 'banco_de_dados', label: 'Banco de Dados' },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState('linguagens');

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>02.</span>
          <h2 className={styles.sectionTitle}>Skills & Tecnologias</h2>
          <div className={styles.titleLine}></div>
        </div>

        <div className={styles.tabs}>
          {categories.map(cat => (
            <button
              key={cat.key}
              className={`${styles.tab} ${activeCategory === cat.key ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.skillsGrid}>
          {skillsData[activeCategory].map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div key={skill.name} className={styles.skillCard} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={styles.skillIcon}>
                  <Icon />
                </div>
                <div className={styles.skillInfo}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <span className={styles.skillLevel}>{skill.level}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;