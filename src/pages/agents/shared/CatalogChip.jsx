import { useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import { CATALOG_META } from '../catalog-metadata.js';
import sharedStyles from './shared.module.css';

export function CatalogChip({ catalogName }) {
  const navigate = useNavigate();
  const meta = CATALOG_META[catalogName];

  if (!meta) {
    return (
      <span
        className={sharedStyles.chipMd}
        style={{
          background: 'color-mix(in srgb, #666 14%, transparent)',
          color: '#666',
          borderColor: 'color-mix(in srgb, #666 40%, transparent)',
        }}
      >
        {catalogName}
      </span>
    );
  }

  const Icon = meta.icon || Package;

  return (
    <button
      type="button"
      className={sharedStyles.chipMd}
      style={{
        background: `color-mix(in srgb, ${meta.color} 14%, transparent)`,
        color: meta.color,
        borderColor: `color-mix(in srgb, ${meta.color} 40%, transparent)`,
      }}
      onClick={() => navigate(`/metaprompts/catalogs/${catalogName}`)}
      title={meta.description_short}
    >
      <Icon size={14} strokeWidth={1.8} />
      <span className={sharedStyles.chipLabel}>{meta.label}</span>
    </button>
  );
}
