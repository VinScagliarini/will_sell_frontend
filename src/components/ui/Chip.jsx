export function Chip({ children, selected = false, variant = 'default', onClick, asAdd = false }) {
  const cls = [
    'chip',
    selected && variant === 'default' && 'chip--selected',
    selected && variant === 'ai' && 'chip--ai-selected',
    selected && variant === 'orange' && 'chip--orange-selected',
    selected && variant === 'danger' && 'chip--danger',
    asAdd && 'chip--add',
  ].filter(Boolean).join(' ');
  return <span className={cls} onClick={onClick}>{children}</span>;
}

export function ChipRow({ children, style }) {
  return <div className="chip-row" style={style}>{children}</div>;
}
