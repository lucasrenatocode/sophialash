import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { HiOutlineMapPin, HiOutlineClock, HiOutlinePhone } from 'react-icons/hi2';
import { SITE } from '../../data/content';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import styles from './Footer.module.css';

const NAV = [
  { label: 'Técnicas', href: '#tecnicas' },
  { label: 'Manutenção', href: '#manutencao' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Agendar horário', href: '#contato' },
];

const Footer = () => {
  const { getLink } = useWhatsApp();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <a href="#topo" className={styles.logo}>
            {SITE.name}
          </a>
          <div className={styles.socials}>
            <a href={getLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp aria-hidden="true" />
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4>Contato</h4>
          <ul className={styles.infoList}>
            <li>
              <HiOutlinePhone aria-hidden="true" />
              <a href={`tel:+${SITE.whatsappNumber}`}>{SITE.phone}</a>
            </li>
            <li>
              <HiOutlineMapPin aria-hidden="true" />
              <span>{SITE.address}</span>
            </li>
            <li>
              <FaInstagram aria-hidden="true" />
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                {SITE.instagram}
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Horário de atendimento</h4>
          <ul className={styles.infoList}>
            {SITE.hours.map((h) => (
              <li key={h.days}>
                <HiOutlineClock aria-hidden="true" />
                <span>
                  {h.days}: <strong>{h.time}</strong>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Navegação</h4>
          <ul className={styles.navList}>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <p>
            © {year} {SITE.name} · {SITE.role}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
