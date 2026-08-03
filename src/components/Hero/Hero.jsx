import { useEffect, useRef } from 'react';
import { FaArrowDown, FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa6';
import { personalInfo } from '../../data/portfolioData';
import styles from './Hero.module.scss';

function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    // Efeito de digitação simples no subtitle
    const subtitle = document.querySelector(`.${styles.subtitle}`);
    if (!subtitle) return;
    
    const text = personalInfo.tagline;
    subtitle.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
      if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
      }
    };
    
    setTimeout(typeWriter, 500);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* Partículas de fundo */}
      <div className={styles.particles}>
        {[...Array(20)].map((_, i) => (
          <span 
            key={i} 
            className={styles.particle}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
          />
        ))}
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.greeting}>👋 Olá, eu sou</span>
          <h1 className={styles.name}>{personalInfo.name}</h1>
          <div className={styles.titleWrapper}>
            <span className={styles.bracket}>{'<'}</span>
            <h2 className={styles.title}>{personalInfo.title}</h2>
            <span className={styles.bracket}>{'/>'}</span>
          </div>
          <p className={styles.subtitle}></p>
          <p className={styles.description}>{personalInfo.description}</p>
          
          <div className={styles.ctaGroup}>
            <a href="#projects" className={styles.primaryBtn}>
              Ver Projetos
              <FaArrowDown className={styles.btnIcon} />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              Entrar em Contato
            </a>
          </div>

          <div className={styles.socialRow}>
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <FaGithub /> GitHub
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <FaLinkedinIn /> LinkedIn
            </a>
            <a href={`mailto:${personalInfo.email}`} className={styles.socialLink}>
              <FaEnvelope /> Email
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.avatarContainer}>
            <div className={styles.avatarGlow}></div>
            <div className={styles.avatar}>
              <span className={styles.avatarText}>AC</span>
            </div>
            <div className={styles.orbitRing}></div>
            <div className={styles.orbitRing2}></div>
          </div>
          
          {/* Cards flutuantes */}
          <div className={`${styles.floatingCard} ${styles.card1}`}>
            <span className={styles.cardIcon}>⚡</span>
            <span>React</span>
          </div>
          <div className={`${styles.floatingCard} ${styles.card2}`}>
            <span className={styles.cardIcon}>🚀</span>
            <span>Node.js</span>
          </div>
          <div className={`${styles.floatingCard} ${styles.card3}`}>
            <span className={styles.cardIcon}>💡</span>
            <span>TypeScript</span>
          </div>
        </div>
      </div>

      <a href="#about" className={styles.scrollIndicator}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </a>
    </section>
  );
}

export default Hero;