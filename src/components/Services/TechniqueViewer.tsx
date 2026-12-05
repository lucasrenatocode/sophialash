import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo, type Variants } from 'framer-motion';
import { HiOutlineClock, HiArrowLongLeft, HiArrowLongRight } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import type { LashService } from '../../data/types';
import Button from '../common/Button';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import { formatPrice } from './format';
import styles from './TechniqueViewer.module.css';

interface TechniqueViewerProps {
  flat: LashService[];
  index: number;
  direction: 1 | -1;
  onSelect: (index: number) => void;
}

const EASE = [0.23, 1, 0.32, 1] as const;

const slideVariants: Variants = {
  enter: (d: number) => ({ x: `${d * 24}%`, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.45, ease: EASE } },
  exit: (d: number) => ({ x: `${d * -24}%`, opacity: 0, transition: { duration: 0.3, ease: EASE } }),
};

const fadeVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const SWIPE_DISTANCE = 56;
const SWIPE_VELOCITY = 450;

const TechniqueViewer = ({ flat, index, direction, onSelect }: TechniqueViewerProps) => {
  const service = flat[index];
  const total = flat.length;
  const { getLink } = useWhatsApp();
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const onDragEnd = (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    const goNext = info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY;
    const goPrev = info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY;
    if (goNext && index < total - 1) onSelect(index + 1);
    else if (goPrev && index > 0) onSelect(index - 1);
  };

  const atStart = index === 0;
  const atEnd = index === total - 1;

  return (
    <div className={styles.viewer}>
      <div className={styles.frame}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={service.id}
            className={styles.slide}
            custom={direction}
            variants={reduce ? fadeVariants : slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag={reduce ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={atStart || atEnd ? 0.12 : 0.28}
            dragMomentum={false}
            onDragEnd={onDragEnd}
          >
            {failed[service.id] ? (
              <div className={styles.fallback}>
                <span>{service.name}</span>
              </div>
            ) : (
              <img
                src={service.image}
                alt={`Resultado do ${service.name}`}
                className={styles.photo}
                style={{ objectPosition: service.focus ?? '50% 50%' }}
                draggable={false}
                onError={() => setFailed((f) => ({ ...f, [service.id]: true }))}
              />
            )}
            {service.featured && <span className={styles.badge}>Mais procurado</span>}
          </motion.div>
        </AnimatePresence>

        <div className={styles.scrim} aria-hidden="true" />
        <p className={`${styles.counter} tnum`} aria-hidden="true">
          {index + 1} de {total}
        </p>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => onSelect(index - 1)}
            disabled={atStart}
            aria-label="Técnica anterior"
          >
            <HiArrowLongLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => onSelect(index + 1)}
            disabled={atEnd}
            aria-label="Próxima técnica"
          >
            <HiArrowLongRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.detail} aria-live="polite">
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <div className={styles.titleRow}>
            <h3 className={styles.name}>{service.name}</h3>
            <p className={`${styles.duration} tnum`}>
              <HiOutlineClock aria-hidden="true" />
              <span className="sr-only">Duração: </span>
              {service.durationLabel}
            </p>
          </div>

          <p className={styles.description}>{service.description}</p>

          <dl className={styles.prices}>
            <div>
              <dt>Aplicação</dt>
              <dd className="tnum">{formatPrice(service.applicationPrice)}</dd>
            </div>
            <div>
              <dt>Manutenção</dt>
              <dd className="tnum">{formatPrice(service.maintenancePrice)}</dd>
            </div>
          </dl>

          <Button
            href={getLink(`Olá! Gostaria de agendar o serviço: ${service.name}`)}
            variant="ink"
            size="lg"
            icon={<FaWhatsapp />}
            className={styles.cta}
          >
            Agendar esse serviço
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default TechniqueViewer;
