import { HiPlus } from 'react-icons/hi2';
import type { FaqItem } from '../../data/types';
import styles from './AccordionItem.module.css';

interface AccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem = ({ item, isOpen, onToggle }: AccordionItemProps) => {
  const panelId = `faq-${item.id}`;
  return (
    <div className={`${styles.item} ${isOpen ? styles.open : ''}`}>
      <h3>
        <button
          className={styles.question}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          id={`${panelId}-btn`}
        >
          <span>{item.question}</span>
          <HiPlus className={styles.icon} aria-hidden="true" />
        </button>
      </h3>

      {/* Altura animada por grid-template-rows: sem medir nem mexer em layout via JS */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={`${panelId}-btn`}
        className={styles.panel}
        inert={!isOpen}
      >
        <div className={styles.panelInner}>
          <p className={styles.answer}>{item.answer}</p>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
