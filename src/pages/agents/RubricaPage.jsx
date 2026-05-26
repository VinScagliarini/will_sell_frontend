import { AgentsList } from './rubrica/AgentsList.jsx';
import { CatalogsList } from './rubrica/CatalogsList.jsx';
import { IterationsAccordion } from './rubrica/IterationsAccordion.jsx';
import { AGENT_META } from './agent-metadata.js';
import { CATALOG_META } from './catalog-metadata.js';
import { ITERATION_META } from './iteration-metadata.js';
import styles from './agents.module.css';

export default function RubricaPage({ data }) {
  const agentCount = data.metaprompts.filter(m => AGENT_META[m.file.replace('.md', '')]).length;
  const catalogCount = Object.keys(CATALOG_META).length;
  const iterCount = Object.keys(ITERATION_META).length;

  return (
    <main className={styles.rubricaPage}>
      <header className={styles.rubricaHeader}>
        <h1 className={styles.rubricaTitle}>Rubrica agenti</h1>
        <p className={styles.rubricaLede}>
          Tutti gli elementi del sistema agentico: {agentCount} agenti, {catalogCount} cataloghi, {iterCount} iterazioni di audit.
        </p>
      </header>

      <AgentsList data={data} />

      <section id="section-catalogs" className={styles.groupSection}>
        <header className={styles.groupHeader}>
          <h2 className={styles.groupTitle}>Cataloghi</h2>
          <p className={styles.groupDesc}>Gli YAML schema consumati dagli agenti runtime.</p>
        </header>
        <CatalogsList data={data} />
      </section>

      <section id="section-iterations" className={styles.groupSection}>
        <header className={styles.groupHeader}>
          <h2 className={styles.groupTitle}>Iterazioni Design Foundry</h2>
          <p className={styles.groupDesc}>Le iterazioni di audit del sistema agentico.</p>
        </header>
        <IterationsAccordion data={data} />
      </section>
    </main>
  );
}
