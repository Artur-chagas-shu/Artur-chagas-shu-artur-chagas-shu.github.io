import { useState } from 'react';
import { FaEnvelope, FaLocationDot, FaPaperPlane } from 'react-icons/fa6';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../../data/portfolioData';
import styles from './Contact.module.scss';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Configurações do EmailJS – substitua pelos seus dados
    const serviceId = 'service_8oh4pw2';
    const templateId = 'template_av78d6o';
    const publicKey = '5t_TxahAnfdTze-uX';

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email: personalInfo.email,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setStatus('sent');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 4000);
      })
      .catch((error) => {
        console.error('Erro ao enviar:', error);
        setStatus('error');
        setTimeout(() => setStatus(''), 4000);
      });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>04.</span>
          <h2 className={styles.sectionTitle}>Contato</h2>
          <div className={styles.titleLine}></div>
        </div>

        <p className={styles.intro}>
          Tem um projeto em mente? Vamos conversar! Estou sempre aberto a novas oportunidades e colaborações.
        </p>

        <div className={styles.content}>
          <div className={styles.info}>
            <div className={styles.infoCard}>
              <FaEnvelope className={styles.infoIcon} />
              <div>
                <span className={styles.infoLabel}>Email</span>
                <a href={`mailto:${personalInfo.email}`} className={styles.infoValue}>
                  {personalInfo.email}
                </a>
              </div>
            </div>
            <div className={styles.infoCard}>
              <FaLocationDot className={styles.infoIcon} />
              <div>
                <span className={styles.infoLabel}>Localização</span>
                <span className={styles.infoValue}>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <input
                type="text"
                placeholder="Seu nome"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className={styles.input}
              />
            </div>
            <div className={styles.formGroup}>
              <input
                type="email"
                placeholder="Seu email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className={styles.input}
              />
            </div>
            <div className={styles.formGroup}>
              <textarea
                placeholder="Sua mensagem..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className={styles.textarea}
              ></textarea>
            </div>
            <button
              type="submit"
              className={`${styles.submitBtn} ${status === 'sending' ? styles.sending : ''} ${status === 'sent' ? styles.sent : ''} ${status === 'error' ? styles.error : ''}`}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Enviando...' : status === 'sent' ? '✓ Mensagem Enviada!' : status === 'error' ? '✗ Erro ao enviar' : (
                <>
                  Enviar Mensagem <FaPaperPlane />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;