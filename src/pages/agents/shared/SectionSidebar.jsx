import { useEffect, useState } from 'react';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import styles from './SectionSidebar.module.css';

/* Generic table-of-contents sidebar.
   - items: [{ id, label, subtitle? }]
   - ariaLabel: aria-label del <nav>
   IntersectionObserver tracks scroll position and highlights active item.
   Click su un item → smooth-scroll alla section con corrispondente id.
*/
export function SectionSidebar({ items, ariaLabel = 'Indice della pagina' }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    if (items.length === 0) return;
    setActiveId(items[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    items.forEach(b => {
      const el = document.getElementById(b.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (items.length === 0) return null;

  return (
    <Card>
      <nav aria-label={ariaLabel}>
        <p className={styles.sidebarTitle}>INDICE</p>
        <ul className={styles.sidebarList}>
          {items.map((b, i) => (
            <li key={b.id}>
              <a
                href={`#${b.id}`}
                className={`${styles.sidebarLink} ${activeId === b.id ? styles.sidebarLinkActive : ''}`}
                onClick={handleClick(b.id)}
              >
                <span className={styles.sidebarLinkNum}>{i + 1}</span>
                <span className={styles.sidebarLinkText}>
                  <span className={styles.sidebarLinkLabel}>{b.label}</span>
                  {b.subtitle && <span className={styles.sidebarLinkSubtitle}>{b.subtitle}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Card>
  );
}
