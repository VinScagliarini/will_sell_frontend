import { useState } from 'react';
import styles from './ChatInput.module.css';

export function ChatInput({
  placeholder = 'Lorem ipsum',
  value: controlledValue,
  onChange,
  onSend,
  onMic,
  onPlus,
  showPlus = false,
  showMic = true,
}) {
  const [internal, setInternal] = useState('');
  const value = controlledValue !== undefined ? controlledValue : internal;
  const setValue = onChange || setInternal;

  const handleSubmit = () => {
    if (!value || !onSend) return;
    onSend(value);
    if (controlledValue === undefined) setInternal('');
  };

  return (
    <div className={styles.wrap}>
      {showPlus && (
        <button type="button" className={styles.plusBtn} onClick={onPlus} aria-label="Aggiungi">+</button>
      )}
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSubmit(); } }}
      />
      {showMic && (
        <button type="button" className={styles.iconBtn} onClick={onMic} aria-label="Microfono">🎙</button>
      )}
      <button type="button" className={styles.sendBtn} onClick={handleSubmit} disabled={!value} aria-label="Invia">↑</button>
    </div>
  );
}
