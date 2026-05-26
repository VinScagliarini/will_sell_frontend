import { useState } from 'react';

export default function Accordion({ num, title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`accordion ${open ? 'accordion--open' : ''}`}>
      <div className="accordion__head" onClick={() => setOpen(!open)}>
        <span><span className="accordion__num">{num}</span>{title}</span>
        <span>{open ? '▲' : '▼'}</span>
      </div>
      {open && <div className="accordion__body">{children}</div>}
    </div>
  );
}
