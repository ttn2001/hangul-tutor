// App.tsx — アプリ全体の枠組み
//
// 役割:
//  - タブの切り替え（文字 / 組み立て / カード / クイズ / 単語）
//  - 「習得済み」の文字とクイズのベストスコアを localStorage に保存し、
//    ヘッダーの進捗表示（習得 x/40字）に反映する
//
// 各タブの中身は components/ 配下のコンポーネントが担当する。

import { useEffect, useState } from 'react';
import Charts from './components/Charts';
import Composer from './components/Composer';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';
import Words from './components/Words';
import { LETTERS } from './data/letters';

type Tab = 'charts' | 'composer' | 'flashcards' | 'quiz' | 'words';

const TABS: { key: Tab; label: string }[] = [
  { key: 'charts', label: '文字' },
  { key: 'composer', label: '組み立て' },
  { key: 'flashcards', label: 'カード' },
  { key: 'quiz', label: 'クイズ' },
  { key: 'words', label: '単語' },
];

const LEARNED_KEY = 'hangul-tutor:learned';
const BEST_KEY = 'hangul-tutor:quiz-best';

// localStorage から習得済み id の配列を読む（壊れたデータでも落ちないように try/catch）。
function loadLearned(): Set<string> {
  try {
    const raw = localStorage.getItem(LEARNED_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(arr.filter((id) => LETTERS.some((l) => l.id === id)));
  } catch {
    return new Set();
  }
}

function loadBest(): number {
  const n = Number(localStorage.getItem(BEST_KEY));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export default function App() {
  const [tab, setTab] = useState<Tab>('charts');
  const [learned, setLearned] = useState<Set<string>>(loadLearned);
  const [bestScore, setBestScore] = useState<number>(loadBest);

  // learned が変わるたびに localStorage へ書き戻す
  useEffect(() => {
    localStorage.setItem(LEARNED_KEY, JSON.stringify([...learned]));
  }, [learned]);

  const toggleLearned = (id: string) => {
    setLearned((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleQuizFinish = (score: number) => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem(BEST_KEY, String(score));
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>ハングル入門</h1>
        <span className="subtitle">日本語話者のための韓国語の文字学習</span>
        <span className="progress-badge">
          習得 {learned.size}/{LETTERS.length}字
        </span>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? 'active' : ''}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main>
        {tab === 'charts' && <Charts learned={learned} onToggleLearned={toggleLearned} />}
        {tab === 'composer' && <Composer />}
        {tab === 'flashcards' && <Flashcards />}
        {tab === 'quiz' && <Quiz bestScore={bestScore} onFinish={handleQuizFinish} />}
        {tab === 'words' && <Words />}
      </main>

      <footer className="note" style={{ marginTop: 24 }}>
        カタカナ表記は日本語話者向けの近似です。実際の発音は音声で確認しながら覚えましょう。
      </footer>
    </div>
  );
}
