import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import Button from '../common/Button';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import { ALL_SERVICES } from '../../data/content';
import portrait from '../../assets/photos/sophia-hero.webp';
import styles from './Hero.module.css';

const EASE = [0.23, 1, 0.32, 1] as const;

type Word = { text: string; em?: boolean; after?: string };

const HEADLINE: Word[] = [
  { text: 'Tenha' },
  { text: 'um' },
  { text: 'olhar' },
  { text: 'marcante' },
  { text: 'e' },
  { text: 'elegante' },
  { text: 'todos', em: true },
  { text: 'os', em: true },
  { text: 'dias', em: true, after: ',' },
  { text: 'sem' },
  { text: 'perder' },
  { text: 'tempo' },
  { text: 'com' },
  { text: 'maquiagem' },
];

const fade = (delay: number, rise = 12) => ({
  initial: { opacity: 0, y: rise },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const Hero = () => {
  const { getLink } = useWhatsApp();
  const fromPrice = Math.min(...ALL_SERVICES.map((s) => s.applicationPrice));

  return (
    <section id="topo" className={styles.hero}>
      <motion.figure
        className={styles.photo}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <img
          src={portrait}
          alt="Sophia Ellen, lash designer, sentada em uma poltrona vestindo terno branco"
          width={903}
          height={722}
          fetchPriority="high"
          decoding="async"
        />
      </motion.figure>

      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <h1 className={styles.headline}>
            {HEADLINE.map((word, i) => (
              <span key={i}>
                <span className={styles.mask}>
                  <motion.span
                    className={`${styles.word} ${word.em ? styles.em : ''}`}
                    initial={{ y: '108%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.05, ease: EASE }}
                  >
                    {word.text}
                    {word.after && <span className={styles.roman}>{word.after}</span>}
                  </motion.span>
                </span>{' '}
              </span>
            ))}
          </h1>

          <motion.p className={styles.lead} {...fade(0.55)}>
            Atendimento personalizado, técnicas modernas e resultados naturais que valorizam a sua beleza — do Volume
            Brasileiro ao Mega Fox.
          </motion.p>

          <motion.div className={styles.actions} {...fade(0.7)}>
            <Button href="#contato" variant="gold" size="lg">
              Agendar Horário
            </Button>
            <Button href={getLink()} variant="line-dark" size="lg" icon={<FaWhatsapp />}>
              Falar no WhatsApp
            </Button>
          </motion.div>

          <motion.p className={styles.facts} {...fade(0.85, 0)}>
            <span>{ALL_SERVICES.length} técnicas</span>
            <span>aplicação a partir de R$&nbsp;{fromPrice}</span>
            <span>manutenção a cada 15 a 21 dias</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;