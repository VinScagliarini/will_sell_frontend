import { useNavigate } from 'react-router-dom';
import styles from './agents.module.css';

const TYPE_LABELS = {
  structure: 'Struttura agentica',
  content: 'Content (KB)',
};

export default function SkillsList({ data }) {
  const navigate = useNavigate();

  return (
    <main className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate('/')}>← Agenti</button>
      <header className={styles.header}>
        <h1 className={styles.title}>Skill installate</h1>
      </header>
      <p className={styles.lede}>
        Skill meta Claude Code in user scope ({data.skills.length} installate). I file vivono in{' '}
        <span className={styles.mono}>~/.claude/commands/</span> — visualizzati dallo snapshot in repo.
      </p>

      <table className={styles.table + ' ' + styles.tableClickable}>
        <thead>
          <tr>
            <th>Skill</th>
            <th>Tipo</th>
            <th>Milestone</th>
            <th>Personas</th>
            <th>References</th>
            <th>Sync</th>
          </tr>
        </thead>
        <tbody>
          {data.skills.map((skill) => (
            <tr key={skill.slug} onClick={() => navigate(`/skills/${skill.slug}`)}>
              <td>
                <span className={styles.mono}>{skill.slug}</span>
                <br />
                <span style={{ fontSize: '0.85em', color: 'var(--ws-color-text-muted)' }}>{skill.description}</span>
              </td>
              <td>{TYPE_LABELS[skill.type] || skill.type}</td>
              <td>{skill.milestone}</td>
              <td>{skill.personas_count}</td>
              <td>{skill.refs_count}</td>
              <td className={styles.mono}>{skill.last_sync}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
