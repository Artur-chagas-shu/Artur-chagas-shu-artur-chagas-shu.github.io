import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedinIn, FaBars, FaXmark } from 'react-icons/fa6';
import { personalInfo } from '../../data/portfolioData';
import styles from './Navbar.module.scss';

const navLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Sobre', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projetos', href: '#projects' },
  { label: 'Contato', href: '#contact' },
];

function Navbar({ scrollY }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const isScrolled = scrollY > 50;

  useEffect(() => {
    const sections = navLinks.map(link => link.href.replace('#', ''));
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [activeSection]);

  // Bloquear scroll quando menu mobile aberto
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#hero" className={styles.logo}>
          {'<'}
          <span className={styles.logoAccent}>Dev</span>
          {'/>'}
        </a>

        <ul className={`${styles.navLinks} ${mobileOpen ? styles.mobileOpen : ''}`}>
          {navLinks.map(link => (
            <li key={link.href}>
              <a 
                href={link.href}
                className={activeSection === link.href.replace('#', '') ? styles.active : ''}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          
          {/* Social icons no mobile */}
          <div className={styles.mobileSocial}>
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
          </div>
        </ul>

        <div className={styles.actions}>
          <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
            <FaGithub />
          </a>
          <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
            <FaLinkedinIn />
          </a>
          <a href={personalInfo.resumeUrl} className={styles.resumeBtn} target="_blank" rel="noopener noreferrer">
            Currículo
          </a>
        </div>

        <button 
          className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;