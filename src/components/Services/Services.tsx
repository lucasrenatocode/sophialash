import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { ServiceGroup } from '../../data/types';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import TechniqueMenu from './TechniqueMenu';
import TechniqueViewer from './TechniqueViewer';
import styles from './Services.module.css';

interface ServicesProps {
  id: string;
  title: ReactNode;
  description: string;
  groups: ServiceGroup[];
}

const Services = ({ id, title, description, groups }: ServicesProps) => {
  const flat = useMemo(() => groups.flatMap((g) => g.services), [groups]);
  // índice e direção da última troca andam juntos para a animação saber de que lado a foto entra
  const [nav, setNav] = useState<{ index: number; direction: 1 | -1 }>({ index: 0, direction: 1 });
  const index = nav.index;
  const isDesktop = useMediaQuery('(min-width: 960px)');

  // Pré-carrega as fotos vizinhas para a troca ser instantânea
  useEffect(() => {
    [flat[index - 1], flat[index + 1]].forEach((s) => {
      if (s) new Image().src = s.image;
    });
  }, [flat, index]);

  if (flat.length === 0) return null;

  const safeIndex = Math.min(index, flat.length - 1);
  const select = (next: number) => {
    if (next < 0 || next >= flat.length || next === safeIndex) return;
    setNav({ index: next, direction: next > safeIndex ? 1 : -1 });
  };

  return (
    <section id={id} className={styles.section}>
      <div className="container">
        <motion.header
          className={styles.heading}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </motion.header>

        <div className={styles.layout}>
          <TechniqueMenu groups={groups} flat={flat} selectedIndex={safeIndex} onSelect={select} variant={isDesktop ? 'list' : 'chips'} />
          <TechniqueViewer
            flat={flat}
            index={safeIndex}
            direction={nav.direction}
            onSelect={select}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
