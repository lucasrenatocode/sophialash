import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '../../data/content';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Serviços', href: '#tecnicas' },
  { label: 'Manutenção', href: '#manutencao' },
  { label: 'FAQ', href: '#faq' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const { getLink } = useWhatsApp();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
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

  // Seção atual destacada no menu
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((prev) => (prev === entry.target.id ? '' : prev));
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  // Menu móvel: trava a rolagem e fecha com Escape
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled || menuOpen ? styles.solid : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#topo" className={styles.logo} onClick={() => setMenuOpen(false)}>
          {SITE.name}
        </a>

        <nav className={styles.nav} aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${active === link.href.slice(1) ? styles.current : ''}`}
              aria-current={active === link.href.slice(1) ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href={getLink()} target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
            <FaWhatsapp aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-movel"
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="menu-movel" className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`} inert={!menuOpen}>
        <nav aria-label="Menu móvel" className={styles.mobileNav}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={styles.mobileLink}>
              {link.label}
            </a>
          ))}
          <a href="#contato" onClick={() => setMenuOpen(false)} className={styles.mobileLink}>
            Agendar horário
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
