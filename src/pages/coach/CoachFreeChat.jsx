import { useEffect, useRef, useState } from 'react';
import { ChatBubble } from '../../design-system/components/ChatBubble/ChatBubble.jsx';
import { ChatInput } from '../../design-system/components/ChatInput/ChatInput.jsx';
import { CoachConfrontCard } from '../../design-system/components/CoachConfrontCard/CoachConfrontCard.jsx';
import styles from './CoachFreeChat.module.css';

export default function CoachFreeChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const timerRef = useRef(null);
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  function handleSend(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed, id: Date.now() },
    ]);
    setInput('');

    // Simulate coach reply after 800ms
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setMessages((prev) => [
        ...prev,
        {
          role: 'coach',
          text: 'Mock coach reply — la chat free col coach non è ancora collegata a un LLM. Per ora racconta pure, ti risponderò davvero in una versione futura.',
          id: Date.now() + 1,
        },
      ]);
    }, 800);
  }

  return (
    <div className={styles.wrap}>
      <CoachConfrontCard
        title="Confrontati con il tuo coach"
        placeholder="Raccontami…"
        showPlus={false}
      />

      <div className={styles.history} role="log">
        {messages.length === 0 && (
          <p className={styles.empty}>
            Comincia tu — chiedi un consiglio, racconta la giornata, o lascia che ti provochi.
          </p>
        )}
        {messages.map((m) => (
          <ChatBubble key={m.id} role={m.role} text={m.text} />
        ))}
      </div>

      <ChatInput
        value={input}
        onChange={setInput}
        onSend={handleSend}
        placeholder="Scrivi al coach…"
        showMic={false}
        showPlus={false}
      />
    </div>
  );
}
