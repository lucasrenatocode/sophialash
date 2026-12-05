import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import Button from '../common/Button';
import { SERVICE_GROUPS } from '../../data/content';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import styles from './ContactForm.module.css';

interface FormData {
  name: string;
  phone: string;
  service: string;
}

/** (81) 99999-9999 enquanto digita; aceita colar com +55, espaços ou traços */
const maskPhone = (raw: string) => {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('55') && digits.length > 11) digits = digits.slice(2);
  digits = digits.slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const ContactForm = () => {
  const [form, setForm] = useState<FormData>({ name: '', phone: '', service: '' });
  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const { getLink } = useWhatsApp();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') setPhoneError(false);
    setForm((prev) => ({ ...prev, [name]: name === 'phone' ? maskPhone(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setPhoneError(true);
      return;
    }
    const message = `Olá! Meu nome é ${form.name.trim()}. Tenho interesse em: ${
      form.service || 'um agendamento'
    }. Meu telefone: ${form.phone}`;
    window.open(getLink(message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        className={styles.success}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        role="status"
      >
        <HiOutlineCheckCircle className={styles.successIcon} aria-hidden="true" />
        <h3>Quase lá!</h3>
        <p>Abrimos o WhatsApp para você finalizar o agendamento com a Sophia.</p>
        <button className={styles.resetLink} onClick={() => setSubmitted(false)}>
          Enviar outra solicitação
        </button>
      </motion.div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate={false}>
      <div className={styles.field}>
        <label htmlFor="name">Nome completo</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Seu nome"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="phone">WhatsApp</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel-national"
          placeholder="(00) 00000-0000"
          value={form.phone}
          onChange={handleChange}
          aria-invalid={phoneError}
          aria-describedby={phoneError ? 'phone-error' : undefined}
        />
        {phoneError && (
          <p id="phone-error" className={styles.error} role="alert">
            Informe o DDD e o número, por exemplo (81) 99999-9999.
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="service">Técnica de interesse</label>
        <select id="service" name="service" value={form.service} onChange={handleChange}>
          <option value="">Selecione (opcional)</option>
          {SERVICE_GROUPS.map((group) => (
            <optgroup key={group.id} label={group.title}>
              {group.services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <Button size="lg" type="submit" variant="ink" icon={<FaWhatsapp />} className={styles.submitBtn}>
        Solicitar Agendamento
      </Button>
      <p className={styles.privacy}>Ao enviar, o WhatsApp abre com a sua mensagem pronta.</p>
    </form>
  );
};

export default ContactForm;
