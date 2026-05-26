import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/progress', label: 'Progress' },
  { to: '/books', label: 'Books' },
  { to: '/approach', label: 'Approach' },
  { to: '/logotel', label: 'Logotel' },
  { to: '/validation', label: 'Validation' },
];

export default function KnowledgeNav() {
  return (
    <nav className="ke-nav" aria-label="Knowledge Explorer sections">
      <ul className="ke-nav-list">
        {NAV_ITEMS.map(item => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) => `ke-nav-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
