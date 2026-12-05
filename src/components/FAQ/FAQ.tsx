import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import Button from '../common/Button';
import AccordionItem from './AccordionItem';
import { FAQS, POLICIES } from '../../data/content';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import styles from './FAQ.module.css';

const EASE = [0.23, 1, 0.32, 1] as const;

const FAQ = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const { getLink } = useWhatsApp();

  return (
    <section id="faq" className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <motion.div
          className={styles.aside}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className={styles.title}>
            Tire suas <em>dúvidas</em>
          </h2>
          <p className={styles.askMore}>Não achou o que procurava? A Sophia responde direto no WhatsApp.</p>
          <Button href={getLink('Olá! Tenho uma dúvida sobre extensão de cílios.')} variant="line-light" icon={<FaWhatsapp />}>
            Tirar dúvida no WhatsApp
          </Button>
        </motion.div>

        <div className={styles.main}>
          <div className={styles.list}>
            {FAQS.map((item) => (
              <AccordionItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              />
            ))}
          </div>

          <motion.aside
            className={styles.policies}
            aria-labelledby="avisos-titulo"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <h3 id="avisos-titulo" className={styles.policiesTitle}>
              Avisos importantes
            </h3>
            <p className={styles.policiesIntro}>
              Para garantir um bom atendimento e organização, pedimos que leiam com atenção:
            </p>
            <ul className={styles.policiesList}>
              {POLICIES.map((policy) => (
                <li key={policy}>{policy}</li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
