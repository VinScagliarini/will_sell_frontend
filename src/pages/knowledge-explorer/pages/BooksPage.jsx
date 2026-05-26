import { useNavigate } from 'react-router-dom';
import Section from '../components/Section.jsx';

export default function BooksPage({ data }) {
  const nav = useNavigate();
  const total = data.books_to_procure.reduce((a, b) => a + parseInt(b.price.replace(/[^0-9]/g, '')), 0);

  return (
    <div className="ke-dashboard-wrap">
      <div className="ke-back-btn" onClick={() => nav('/')}>← Torna alla dashboard</div>
      <Section title={`Libri da procurare — Totale: €${total}`} icon="📚" color="purple">
        {data.books_to_procure.map((b, i) => (
          <div key={i} className="ke-book-card" style={{ marginBottom: 12 }}>
            <div>
              <div className="ke-book-title">{b.title}</div>
              <div className="ke-book-author">{b.author} · Feature: {b.features.join(', ')}</div>
              <div className="ke-book-desc">{b.description}</div>
              {b.isbn && <div className="ke-book-isbn">ISBN: {b.isbn}</div>}
              <span className={`ke-badge ke-${b.priority === 'ALTA' ? 'red' : 'orange'}`} style={{ marginTop: 4 }}>{b.priority}</span>
            </div>
            <div className="ke-book-price">{b.price}</div>
          </div>
        ))}
      </Section>
    </div>
  );
}
