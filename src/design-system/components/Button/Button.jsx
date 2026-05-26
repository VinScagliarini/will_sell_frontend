import styles from './Button.module.css';

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  onClick,
  children,
  ...rest
}) {
  const className = [styles.btn, styles[variant], styles[size]].join(' ');
  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
