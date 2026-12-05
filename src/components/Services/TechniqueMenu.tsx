import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { LashService, ServiceGroup } from '../../data/types';
import { formatPrice } from './format';
import styles from './TechniqueMenu.module.css';

interface TechniqueMenuProps {
  groups: ServiceGroup[];
  flat: LashService[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  variant: 'list' | 'chips';
}

/**
 * Seletor de técnicas. Usa radios nativos: setas do teclado, foco e leitor de tela
 * funcionam sem código extra. Desktop: cardápio com preços. Celular: chips rolando na horizontal.
 */
const TechniqueMenu = ({ groups, flat, selectedIndex, onSelect, variant }: TechniqueMenuProps) => {
  const scroller = useRef<HTMLDivElement>(null);
  const indexOf = (id: string) => flat.findIndex((s) => s.id === id);

  // Chips: mantém o selecionado centralizado ao navegar por swipe ou setas
  useEffect(() => {
    if (variant !== 'chips') return;
    const box = scroller.current;
    const chip = box?.querySelector<HTMLElement>('[data-selected="true"]');
    if (!box || !chip) return;
    box.scrollTo({ left: chip.offsetLeft - box.clientWidth / 2 + chip.offsetWidth / 2, behavior: 'smooth' });
  }, [selectedIndex, variant]);

  if (variant === 'chips') {
    return (
      <div className={styles.chipsWrap}>
        <div ref={scroller} className={styles.chips} role="radiogroup" aria-label="Escolha uma técnica">
          {groups.map((group) => (
            <div key={group.id} className={styles.chipGroup} role="group" aria-label={group.title}>
              <span className={styles.chipGroupTitle} aria-hidden="true">
                {group.title}
              </span>
              {group.services.map((service) => {
                const selected = flat[selectedIndex]?.id === service.id;
                return (
                  <label key={service.id} className={styles.chip} data-selected={selected}>
                    <input
                      type="radio"
                      name="tecnica-chips"
                      className={styles.radio}
                      checked={selected}
                      onChange={() => onSelect(indexOf(service.id))}
                    />
                    <span>{service.name.replace(/^Volume /, '')}</span>
                  </label>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.menu} role="radiogroup" aria-label="Escolha uma técnica">
      <p className={styles.hint} aria-hidden="true">
        Toque em uma técnica para ver a foto e os detalhes
      </p>

      {groups.map((group) => (
        <div key={group.id} className={styles.group} role="group" aria-labelledby={`grupo-${group.id}`}>
          <h3 id={`grupo-${group.id}`} className={styles.groupTitle}>
            {group.title}
          </h3>
          {group.description && <p className={styles.groupDesc}>{group.description}</p>}

          <ul>
            {group.services.map((service) => {
              const selected = flat[selectedIndex]?.id === service.id;
              return (
                <li key={service.id}>
                  <label className={styles.row} data-selected={selected}>
                    <input
                      type="radio"
                      name="tecnica-lista"
                      className={styles.radio}
                      checked={selected}
                      onChange={() => onSelect(indexOf(service.id))}
                    />
                    {selected && (
                      <motion.span
                        layoutId="fundo-tecnica"
                        className={styles.fill}
                        aria-hidden="true"
                        transition={{ type: 'spring', duration: 0.4, bounce: 0.12 }}
                      />
                    )}
                    <span className={styles.name}>
                      {service.name}
                      {service.featured && <span className={styles.tag}>Mais procurado</span>}
                    </span>
                    <span className={`${styles.price} tnum`}>{formatPrice(service.applicationPrice)}</span>
                    <svg className={styles.chevron} viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                      <path
                        d="M7.5 4.5 13 10l-5.5 5.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default TechniqueMenu;