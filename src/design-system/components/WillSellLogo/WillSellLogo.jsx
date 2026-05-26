import styles from './WillSellLogo.module.css';

export function WillSellLogo({ size = 'md', tone = 'default' }) {
  const className = [
    styles.logo,
    styles[size],
    tone === 'brand' && styles.brand,
  ].filter(Boolean).join(' ');
  return <span className={className}>WILLSELL</span>;
}
