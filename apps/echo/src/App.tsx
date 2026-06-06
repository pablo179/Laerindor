import { type FormEvent, useState } from 'react';

import styles from './App.module.css';

export default function App() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = (await res.json()) as { answer: string };
      setAnswer(data.answer);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.scene}>
      <div className={styles.character} />
      <div className={styles.chat}>
        <p className={styles.answer}>
          {answer ?? 'Hacé una pregunta para empezar.'}
        </p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.input}
            value={question}
            onChange={e => {
              setQuestion(e.target.value);
            }}
            placeholder="Preguntá algo..."
          />
          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? '...' : 'Enviar'}
          </button>
        </form>
      </div>
    </div>
  );
}
