import styles from './Card.module.css';

export function Card({ variant = 'default', title, description, children, onClick, ...rest }) {
  const className = [styles.card, styles[variant]].join(' ');
  return (
    <div className={className} onClick={onClick} role={onClick ? 'button' : undefined} {...rest}>
      {title && <h3 className={styles.title}>{title}</h3>}
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </div>
  );
}
