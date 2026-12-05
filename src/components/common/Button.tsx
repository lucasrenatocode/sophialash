import type { ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: ReactNode;
  /** gold: CTA principal sobre espresso · ink: CTA principal sobre marfim · line-dark / line-light: secundário sobre espresso / marfim */
  variant?: 'gold' | 'ink' | 'line-dark' | 'line-light';
  href?: string;
  onClick?: () => void;
  size?: 'md' | 'lg';
  icon?: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const Button = ({
  children,
  variant = 'gold',
  href,
  onClick,
  size = 'md',
  icon,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) => {
  const classes = `${styles.btn} ${styles[variant]} ${styles[size]} ${className}`;
  const content = (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </>
  );

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes} type={type} disabled={disabled}>
      {content}
    </button>
  );
};

export default Button;
