// Words.tsx — 単語タブ
// 漢字語スターター単語の一覧。展開すると音節ごとの分解が見える。

import { useState } from 'react';
import { WORDS } from '../data/words';

export default function Words() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      <p className="note">
        韓国語には日本語と漢字を共有する単語（漢字語）がたくさんあります。
        音の対応をつかむと、知らない単語でも読みが推測できるようになります。
        単語をタップすると音節ごとの分解が見られます。カタカナは実際の発音に寄せた読みで、
        連音や濃音化が起きるため、音節の単純な連結と違うことがあります（例: 학교 は ハッキョ）。
      </p>
      {WORDS.map((word, i) => (
        <div className="word-item" key={word.hangul}>
          <button onClick={() => setOpen(open === i ? null : i)}>
            <span className="w-hangul">{word.hangul}</span>
            <span className="w-kana">{word.katakana}</span>
            <span>
              {word.japanese}（{word.kanji}）
            </span>
            <span className="w-jp">{word.romaja}</span>
          </button>
          {open === i && (
            <div className="word-detail">
              {word.syllables.map((s) => (
                <div className="syllable-box" key={s.hangul}>
                  <span className="s-hg">{s.hangul}</span>
                  <span className="s-kana">{s.katakana}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
