// Charts.tsx — 文字チャートタブ
// 子音・母音のグリッドを表示し、クリックした文字の詳細（読み・解説・例音節）と
// 終声（パッチム）の代表音テーブルを示す。

import { useState } from 'react';
import { FINALS, LETTERS, TYPE_LABELS, type Letter, type LetterType } from '../data/letters';
import {
  composeSyllable,
  initialIndexOf,
  syllableKatakana,
  syllableRomaja,
  vowelIndexOf,
} from '../lib/hangul';

interface Props {
  learned: Set<string>;
  onToggleLearned: (id: string) => void;
}

const TYPE_ORDER: LetterType[] = ['consonant', 'tense', 'vowel', 'compound'];

// 詳細パネルに出す「その文字を使った例音節」を組み立てる。
// 子音なら代表母音（ㅏㅓㅗㅜㅣ）と、母音なら代表子音（ㄱㄴㅁㅅ＋母音のみ）と組み合わせる。
function exampleSyllables(letter: Letter): { syllable: string; kana: string; romaja: string }[] {
  if (letter.type === 'consonant' || letter.type === 'tense') {
    const ci = initialIndexOf(letter.hangul);
    return ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅣ'].map((v) => {
      const vi = vowelIndexOf(v);
      return {
        syllable: composeSyllable(ci, vi, 0),
        kana: syllableKatakana(ci, vi, 0),
        romaja: syllableRomaja(ci, vi, 0),
      };
    });
  }
  const vi = vowelIndexOf(letter.hangul);
  return ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ', 'ㅇ'].map((c) => {
    const ci = initialIndexOf(c);
    return {
      syllable: composeSyllable(ci, vi, 0),
      kana: syllableKatakana(ci, vi, 0),
      romaja: syllableRomaja(ci, vi, 0),
    };
  });
}

export default function Charts({ learned, onToggleLearned }: Props) {
  const [selected, setSelected] = useState<Letter>(LETTERS[0]);

  return (
    <div>
      {TYPE_ORDER.map((type) => (
        <section key={type}>
          <h2 className="section-title">{TYPE_LABELS[type]}</h2>
          <div className="letter-grid">
            {LETTERS.filter((l) => l.type === type).map((letter) => (
              <button
                key={letter.id}
                className={[
                  'letter-cell',
                  selected.id === letter.id ? 'selected' : '',
                  learned.has(letter.id) ? 'learned' : '',
                ].join(' ')}
                onClick={() => setSelected(letter)}
              >
                {learned.has(letter.id) && <span className="learned-dot">✓</span>}
                <span className="hg">{letter.hangul}</span>
                <span className="kana">{letter.katakana}</span>
              </button>
            ))}
          </div>
        </section>
      ))}

      {/* 選択中の文字の詳細 */}
      <h2 className="section-title">文字の詳細</h2>
      <div className="card letter-detail">
        <div className="big">{selected.hangul}</div>
        <div className="meta">
          <p>
            <strong>カタカナの目安:</strong> {selected.katakana}
            {'　'}
            <strong>ローマ字:</strong> {selected.romaja}
          </p>
          <p>{selected.noteJa}</p>
          <p style={{ marginBottom: 4 }}>
            <strong>例音節:</strong>
          </p>
          <div className="example-syllables">
            {exampleSyllables(selected).map((ex) => (
              <span key={ex.syllable}>
                {ex.syllable}
                <small>
                  {ex.kana} / {ex.romaja}
                </small>
              </span>
            ))}
          </div>
          <div className="row">
            <button
              className={learned.has(selected.id) ? 'btn' : 'btn primary'}
              onClick={() => onToggleLearned(selected.id)}
            >
              {learned.has(selected.id) ? '習得済みを取り消す' : '習得済みにする ✓'}
            </button>
          </div>
        </div>
      </div>

      {/* 終声（パッチム）テーブル */}
      <h2 className="section-title">終声（パッチム）の代表音</h2>
      <div className="card">
        <p className="note" style={{ marginTop: 0 }}>
          音節の最後に置かれる子音を終声（パッチム）といいます。使える字母は27ありますが、
          実際の発音は7つの代表音に集約されます。複合終声（2文字の組み合わせ）は、
          原則として片方の音だけが残ります。
        </p>
        <table className="finals">
          <thead>
            <tr>
              <th>代表音</th>
              <th>終声の字母</th>
              <th>カタカナの目安</th>
            </tr>
          </thead>
          <tbody>
            {['k', 'n', 't', 'l', 'm', 'p', 'ng'].map((group) => {
              const rows = FINALS.filter((f) => f.group === group);
              return (
                <tr key={group}>
                  <td>
                    <strong>{group}</strong>
                  </td>
                  <td className="f-jamo">{rows.map((f) => f.jamo).join(' ')}</td>
                  <td>{rows[0].katakana}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
