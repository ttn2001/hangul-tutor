// Composer.tsx — 音節の組み立てタブ
// 初声・中声・終声を選ぶと、lib/hangul.ts の合成式で音節文字が組み上がる。

import { useState } from 'react';
import {
  CHOSEONG,
  JONGSEONG,
  JUNGSEONG,
  composeSyllable,
  syllableKatakana,
  syllableRomaja,
} from '../lib/hangul';

export default function Composer() {
  const [ci, setCi] = useState(0); // 初声インデックス（ㄱ）
  const [vi, setVi] = useState(0); // 中声インデックス（ㅏ）
  const [fi, setFi] = useState(0); // 終声インデックス（0 = なし）

  const syllable = composeSyllable(ci, vi, fi);

  return (
    <div className="card">
      <div className="composer-display">
        <div className="syllable">{syllable}</div>
        <div className="reading">
          {syllableKatakana(ci, vi, fi)}（{syllableRomaja(ci, vi, fi)}）
        </div>
        <p className="note">
          ※ カタカナは日本語話者向けの近似です。韓国語の音そのものとは少し異なります。
        </p>
      </div>

      <div className="jamo-picker">
        <div className="label">初声（しょせい）— 音節の頭の子音</div>
        <div className="jamo-buttons">
          {CHOSEONG.map((jamo, i) => (
            <button key={jamo} className={i === ci ? 'selected' : ''} onClick={() => setCi(i)}>
              {jamo}
            </button>
          ))}
        </div>
      </div>

      <div className="jamo-picker">
        <div className="label">中声（ちゅうせい）— 母音</div>
        <div className="jamo-buttons">
          {JUNGSEONG.map((jamo, i) => (
            <button key={jamo} className={i === vi ? 'selected' : ''} onClick={() => setVi(i)}>
              {jamo}
            </button>
          ))}
        </div>
      </div>

      <div className="jamo-picker">
        <div className="label">終声（しゅうせい／パッチム）— 音節の最後の子音（任意）</div>
        <div className="jamo-buttons">
          {JONGSEONG.map((jamo, i) => (
            <button
              key={i}
              className={i === fi ? 'selected' : ''}
              onClick={() => setFi(i)}
              style={i === 0 ? { width: 'auto', padding: '0 10px', fontSize: '0.95rem' } : undefined}
            >
              {i === 0 ? 'なし' : jamo}
            </button>
          ))}
        </div>
      </div>

      {/* 音節の構造（解剖） */}
      <div className="anatomy">
        <div className="part">
          <span className="part-name">初声 초성</span>
          <span className="part-jamo">{CHOSEONG[ci]}</span>
          <div className="note">音節の頭に置く子音。ㅇ のときは無音で、母音から始まる。</div>
        </div>
        <div className="part">
          <span className="part-name">中声 중성</span>
          <span className="part-jamo">{JUNGSEONG[vi]}</span>
          <div className="note">母音。縦長の母音は初声の右に、横長の母音は初声の下に書く。</div>
        </div>
        <div className="part">
          <span className="part-name">終声 종성</span>
          <span className="part-jamo">{fi === 0 ? '—' : JONGSEONG[fi]}</span>
          <div className="note">音節の末尾に置く子音（パッチム）。ブロックの一番下に書く。</div>
        </div>
      </div>
    </div>
  );
}
