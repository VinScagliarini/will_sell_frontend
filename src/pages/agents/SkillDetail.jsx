import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MarkdownRenderer } from '../../lib/MarkdownRenderer.jsx';
import { CopyableCodeBlock } from '../../lib/CopyableCodeBlock.jsx';
import styles from './agents.module.css';

export default function SkillDetail({ data }) {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [selectedRef, setSelectedRef] = useState(null);
  const [selectedPersona, setSelectedPersona] = useState(null);

  const skill = data.skills.find(s => s.slug === slug);

  if (!skill) {
    return (
      <main className={styles.page}>
        <button className={styles.backBtn} onClick={() => navigate('/skills')}>← Skill installate</button>
        <p className={styles.lede}>Skill non trovata: {slug}</p>
      </main>
    );
  }

  let mainContent = skill.entry_content;
  let mainTitle = `${slug}.md`;
  let copyLabel = 'Skill entry (raw)';
  if (selectedPersona) {
    const p = skill.personas.find(p => p.name === selectedPersona);
    mainContent = p?.content || '';
    mainTitle = `personas/${p?.file || selectedPersona}`;
    copyLabel = 'Persona prompt (raw)';
  } else if (selectedRef) {
    const r = skill.references.find(r => r.name === selectedRef);
    mainContent = r?.content || '';
    mainTitle = `references/${r?.file || selectedRef}`;
    copyLabel = 'Reference (raw)';
  }

  return (
    <main className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate('/skills')}>← Skill installate</button>
      <header className={styles.header}>
        <h1 className={styles.title}>{skill.name}</h1>
      </header>

      <div className={styles.detailLayout}>
        <div className={styles.detailMain}>
          <CopyableCodeBlock
            content={mainContent}
            label={copyLabel}
            filename={mainTitle}
          />
          <MarkdownRenderer content={mainContent} className={styles.markdownContent} />
        </div>

        <aside className={styles.detailSidebar}>
          <p className={styles.sidebarTitle}>Entry point</p>
          <div
            className={styles.sidebarItem}
            style={{ cursor: 'pointer', color: !selectedRef && !selectedPersona ? 'var(--ws-color-accent-primary)' : undefined }}
            onClick={() => { setSelectedRef(null); setSelectedPersona(null); }}
          >
            {slug}.md
          </div>

          {skill.personas.length > 0 && (
            <>
              <p className={styles.sidebarTitle} style={{ marginTop: 'var(--ws-space-3)' }}>
                Personas ({skill.personas.length})
              </p>
              {skill.personas.map(p => (
                <div
                  key={p.name}
                  className={styles.sidebarItem}
                  style={{
                    cursor: 'pointer',
                    color: selectedPersona === p.name ? 'var(--ws-color-accent-primary)' : undefined,
                  }}
                  onClick={() => { setSelectedPersona(p.name); setSelectedRef(null); }}
                >
                  {p.name}
                </div>
              ))}
            </>
          )}

          {skill.references.length > 0 && (
            <>
              <p className={styles.sidebarTitle} style={{ marginTop: 'var(--ws-space-3)' }}>
                References ({skill.references.length})
              </p>
              {skill.references.map(r => (
                <div
                  key={r.name}
                  className={styles.sidebarItem}
                  style={{
                    cursor: 'pointer',
                    color: selectedRef === r.name ? 'var(--ws-color-accent-primary)' : undefined,
                  }}
                  onClick={() => { setSelectedRef(r.name); setSelectedPersona(null); }}
                >
                  {r.name}
                </div>
              ))}
            </>
          )}
        </aside>
      </div>
    </main>
  );
}
