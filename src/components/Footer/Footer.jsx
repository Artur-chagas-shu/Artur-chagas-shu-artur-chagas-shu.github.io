import { FaGithub, FaLinkedinIn, FaTwitter, FaHeart } from 'react-icons/fa6';
import { personalInfo } from '../../data/portfolioData';
import styles from './Footer.module.scss';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <a href="#hero" className={styles.logo}>
            {'<'}
            <span className={styles.logoAccent}>Dev</span>
            {'/>'}
          </a>
          
          <div className={styles.socialLinks}>
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={personalInfo.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {year} {personalInfo.name}. Todos os direitos reservados.
          </p>
          <p className={styles.madeWith}>
            Feito com <FaHeart className={styles.heart} /> usando React & SASS
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;