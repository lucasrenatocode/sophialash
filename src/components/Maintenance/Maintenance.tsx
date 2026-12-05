import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HiOutlineHandRaised } from 'react-icons/hi2';
import styles from './Maintenance.module.css';

const EASE = [0.23, 1, 0.32, 1] as const;

const Maintenance = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="manutencao" className={styles.section}>
      <div className="container">
        <motion.header
          className={styles.heading}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className={styles.title}>
            Como manter seu olhar <em>sempre impecável</em>
          </h2>
          <p className={styles.lead}>
            A manutenção regular é o segredo para manter o volume, o design e a saúde dos seus cílios.
          </p>
        </motion.header>

        {/* Linha do tempo: a linha se desenha conforme a página rola */}
        <div ref={ref} className={styles.timeline}>
          <svg className={styles.track} viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <line x1="0" y1="12" x2="1000" y2="12" className={styles.trackBase} vectorEffect="non-scaling-stroke" />
            <motion.line
              x1="0"
              y1="12"
              x2="1000"
              y2="12"
              className={styles.trackDraw}
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduce ? 1 : draw }}
            />
          </svg>

          <ol className={styles.steps}>
            <li className={styles.step}>
              <span className={styles.node} aria-hidden="true" />
              <h3>Dia da aplicação</h3>
              <p>
                Nas primeiras 24 horas, evite contato com água para a colagem fixar completamente.
              </p>
            </li>
            <li className={styles.step}>
              <span className={styles.node} aria-hidden="true" />
              <h3>A cada 15 a 21 dias</h3>
              <p>
                Prazo recomendado para realizar a manutenção, repondo os fios que caíram naturalmente. Valor da
                manutenção a partir de R$&nbsp;50, conforme a técnica escolhida na aplicação original.
              </p>
            </li>
            <li className={styles.step}>
              <span className={styles.node} aria-hidden="true" />
              <h3>Todos os dias</h3>
              <p>
                <HiOutlineHandRaised className={styles.inlineIcon} aria-hidden="true" />
                Evite produtos oleosos próximos aos olhos e escove os fios delicadamente todos os dias.
              </p>
            </li>
          </ol>
        </div>

        <motion.p
          className={styles.note}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <strong>Importante:</strong> não é realizada manutenção em cima do serviço de outra profissional. A remoção tem valor
          de R$&nbsp;45,00.
        </motion.p>
      </div>
    </section>
  );
};

export default Maintenance;
