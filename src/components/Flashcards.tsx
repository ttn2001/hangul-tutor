// Flashcards.tsx — フラッシュカードタブ
// 文字セットを1枚ずつめくり、裏面で読みと解説を確認する。

import { useState } from 'react';
import { LETTERS, type Letter } from '../data/letters';

// 配列をシャッフルした新しい配列を返す（Fisher–Yates）。
function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards() {
  const [deck, setDeck] = useState<Letter[]>(() => shuffled(LETTERS));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck[index];

  const go = (next: number) => {
    setIndex(((next % deck.length) + deck.length) % deck.length);
    setFlipped(false);
  };

  return (
    <div>
      <div className="flashcard" onClick={() => setFlipped((f) => !f)}>
        {!flipped ? (
          <>
            <div className="front">{card.hangul}</div>
            <p className="note">タップで答えを見る</p>
          </>
        ) : (
          <>
            <div className="back-kana">
              {card.katakana}（{card.romaja}）
            </div>
            <p className="back-note">{card.noteJa}</p>
          </>
        )}
      </div>
      <div className="row center">
        <button className="btn" onClick={() => go(index - 1)}>
          ← 前へ
        </button>
        <span className="note">
          {index + 1} / {deck.length}
        </span>
        <button className="btn" onClick={() => go(index + 1)}>
          次へ →
        </button>
        <button
          className="btn"
          onClick={() => {
            setDeck(shuffled(LETTERS));
            setIndex(0);
            setFlipped(false);
          }}
        >
          シャッフル
        </button>
      </div>
    </div>
  );
}
