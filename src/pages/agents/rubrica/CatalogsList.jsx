import { useNavigate } from 'react-router-dom';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import { CATALOG_META } from '../catalog-metadata.js';
import styles from '../agents.module.css';

function VersionBadge({ version }) {
  return <span className={styles.badgeLiveDS}>{version}</span>;
}

export function CatalogsList({ data }) {
  const navigate = useNavigate();

  return (
    <div className={styles.rubricaGrid}>
      {Object.entries(CATALOG_META).map(([name, meta]) => {
        const Icon = meta.icon;
        const cat = data.catalogs?.find(c => c.name === name);
        const version = cat?.version ? `v${cat.version}` : 'v?';
        const entries = cat?.entries_count;
        const lastUpdated = cat?.last_updated;

        return (
          <Card
            key={name}
            variant="interactive"
            onClick={() => navigate(`/metaprompts/catalogs/${name}`)}
          >
            <div className={styles.rubricaCardInner}>
              <div className={styles.rubricaCardHead}>
                <div className={styles.rubricaCardIcon} style={{ background: meta.color }}>
                  {Icon && <Icon size={20} strokeWidth={1.5} color="white" />}
                </div>
                <div className={styles.rubricaCardTitleBlock}>
                  <h3 className={styles.rubricaCardTitle}>{meta.label}</h3>
                </div>
                <VersionBadge version={version} />
              </div>

              <p className={styles.rubricaCardRole}>{meta.description_short}</p>

              <div className={styles.rubricaCardFooter}>
                <span className={styles.rubricaCardFile}>{cat?.file || `${name}.yaml`}</span>
                <span>{entries ? `${entries} entries` : (lastUpdated || '')}</span>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
