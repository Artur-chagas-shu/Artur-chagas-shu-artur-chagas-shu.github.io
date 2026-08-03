import { useState } from 'react';
import { FaGithub, FaArrowUpRightFromSquare, FaFolder, FaStar } from 'react-icons/fa6';
import { projectsData } from '../../data/portfolioData';
import styles from './Projects.module.scss';

function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : filter === 'featured' 
      ? projectsData.filter(p => p.featured) 
      : projectsData;

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>03.</span>
          <h2 className={styles.sectionTitle}>Projetos</h2>
          <div className={styles.titleLine}></div>
        </div>

        <div className={styles.filters}>
          <button 
            className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'featured' ? styles.active : ''}`}
            onClick={() => setFilter('featured')}
          >
            <FaStar className={styles.starIcon} /> Destaques
          </button>
        </div>

        <div className={styles.grid}>
          {filteredProjects.map((project, index) => (
            <article 
              key={project.id} 
              className={styles.card}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <FaFolder />
                </div>
                <div className={styles.cardLinks}>
                  {project.githubUrl !== '#' && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <FaGithub />
                    </a>
                  )}
                  {project.liveUrl !== '#' && (
                   <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
  <FaArrowUpRightFromSquare />
</a>
                  )}
                </div>
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDescription}>{project.description}</p>

              <div className={styles.cardTags}>
                {project.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>

              <div 
                className={styles.cardGlow} 
                style={{ background: `radial-gradient(circle at center, ${project.color}15 0%, transparent 70%)` }}
              ></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;