// Quiz.tsx — クイズタブ
// 10問1ラウンドの4択クイズ。モードは「文字 → カタカナ」と「カタカナ → 文字」。
// ベストスコアは App 側で localStorage に保存される。

import { useMemo, useState } from 'react';
import { LETTERS, type Letter } from '../data/letters';

export type QuizMode = 'toKatakana' | 'toLetter';

interface Question {
  answer: Letter;
  choices: Letter[]; // 4択（正解を含む）
}

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 10問を生成する：正解10字を抽出し、それぞれに誤答3字を付ける。
function makeQuestions(): Question[] {
  return shuffled(LETTERS)
    .slice(0, 10)
    .map((answer) => {
      const distractors = shuffled(LETTERS.filter((l) => l.id !== answer.id)).slice(0, 3);
      return { answer, choices: shuffled([answer, ...distractors]) };
    });
}

interface Props {
  bestScore: number;
  onFinish: (score: number) => void;
}

export default function Quiz({ bestScore, onFinish }: Props) {
  const [mode, setMode] = useState<QuizMode>('toKatakana');
  const [round, setRound] = useState(0); // ラウンドを数え直すためのキー
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions());
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState<string | null>(null); // 選んだ文字の id
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = useMemo(() => questions[current], [questions, current]);

  const startRound = (nextMode: QuizMode) => {
    setMode(nextMode);
    setQuestions(makeQuestions());
    setCurrent(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
    setRound((r) => r + 1);
  };

  const pick = (letter: Letter) => {
    if (picked) return; // 回答済みなら無視
    setPicked(letter.id);
    if (letter.id === question.answer.id) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
      onFinish(score);
    } else {
      setCurrent((c) => c + 1);
      setPicked(null);
    }
  };

  return (
    <div className="card" key={round}>
      <div className="row" style={{ marginTop: 0 }}>
        <button
          className={mode === 'toKatakana' ? 'btn primary' : 'btn'}
          onClick={() => startRound('toKatakana')}
        >
          文字 → カタカナ
        </button>
        <button
          className={mode === 'toLetter' ? 'btn primary' : 'btn'}
          onClick={() => startRound('toLetter')}
        >
          カタカナ → 文字
        </button>
        <span className="note">ベストスコア: {bestScore} / 10</span>
      </div>

      {finished ? (
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <p className="score-line" style={{ fontSize: '1.4rem' }}>
            結果: {score} / {questions.length} 点
          </p>
          <p className="note">
            {score === 10
              ? '全問正解です！'
              : score >= 7
                ? 'よくできました。間違えた文字をチャートで復習しましょう。'
                : 'チャートとフラッシュカードで復習してから、もう一度挑戦しましょう。'}
          </p>
          <button className="btn primary" onClick={() => startRound(mode)}>
            もう一度
          </button>
        </div>
      ) : (
        <>
          <p className="score-line">
            第{current + 1}問 / {questions.length}　スコア: {score}
          </p>
          {mode === 'toKatakana' ? (
            <div className="quiz-question">{question.answer.hangul}</div>
          ) : (
            <div className="quiz-question kana-mode">{question.answer.katakana}</div>
          )}
          <div className="quiz-choices">
            {question.choices.map((choice) => {
              const isAnswer = choice.id === question.answer.id;
              const isPicked = picked === choice.id;
              return (
                <button
                  key={choice.id}
                  disabled={picked !== null}
                  className={picked ? (isAnswer ? 'correct' : isPicked ? 'wrong' : '') : ''}
                  onClick={() => pick(choice)}
                >
                  {mode === 'toKatakana' ? choice.katakana : choice.hangul}
                </button>
              );
            })}
          </div>
          {picked && (
            <div className="row center">
              <span>
                {picked === question.answer.id
                  ? '正解！'
                  : `正解は ${question.answer.hangul}（${question.answer.katakana}）`}
              </span>
              <button className="btn primary" onClick={next}>
                {current + 1 >= questions.length ? '結果を見る' : '次の問題 →'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
