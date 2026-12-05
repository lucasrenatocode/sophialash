import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import Button from '../common/Button';
import ContactForm from './ContactForm';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import photo from '../../assets/photos/sophia-vermelho.webp';
import styles from './FinalCTA.module.css';

const EASE = [0.23, 1, 0.32, 1] as const;

const FinalCTA = () => {
  const { getLink } = useWhatsApp();

  return (
    <section id="contato" className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <motion.div
          className={styles.textCol}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className={styles.headline}>
            Agende agora e descubra como um olhar bem valorizado pode <em>transformar sua autoestima</em>
          </h2>

          <figure className={styles.figure}>
            <img
              src={photo}
              alt="Sophia Ellen usando extensão de cílios"
              width={1328}
              height={747}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <Button href={getLink()} variant="gold" size="lg" icon={<FaWhatsapp />} className={styles.whatsappBtn}>
            Agendar pelo WhatsApp
          </Button>
        </motion.div>

        <motion.div
          className={styles.formCol}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
