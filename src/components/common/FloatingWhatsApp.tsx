import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import styles from './FloatingWhatsApp.module.css';

/**
 * Atalho fixo para o WhatsApp. Só aparece depois que os CTAs da primeira dobra saem
 * da tela, para não competir com eles. O anel de atenção toca uma vez, não em loop.
 */
const FloatingWhatsApp = () => {
  const { getLink } = useWhatsApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight * 0.75);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a
      href={getLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.float} ${visible ? styles.visible : ''}`}
      aria-label="Falar no WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <span className={styles.ring} aria-hidden="true" />
      <FaWhatsapp />
    </a>
  );
};

export default FloatingWhatsApp;
