// words.ts — 漢字語スターター単語
//
// 韓国語の語彙の多くは漢字語で、日本語の漢字語と音が対応するものが多い。
// katakana は「実際の韓国語の発音」に寄せた読み（連音・濃音化などを反映）。
// syllables は音節ごとの分解で、タップすると各音節の読みが確認できる。

export interface WordSyllable {
  hangul: string;
  katakana: string;
}

export interface Word {
  hangul: string;
  katakana: string; // 単語全体の実際の読み
  romaja: string;
  japanese: string; // 日本語の意味
  kanji: string; // 対応する漢字
  syllables: WordSyllable[];
}

export const WORDS: Word[] = [
  {
    hangul: '한국', katakana: 'ハングク', romaja: 'Hanguk', japanese: '韓国', kanji: '韓國',
    syllables: [
      { hangul: '한', katakana: 'ハン' },
      { hangul: '국', katakana: 'クク' },
    ],
  },
  {
    hangul: '학생', katakana: 'ハクセン', romaja: 'haksaeng', japanese: '学生', kanji: '學生',
    syllables: [
      { hangul: '학', katakana: 'ハク' },
      { hangul: '생', katakana: 'セン' },
    ],
  },
  {
    hangul: '학교', katakana: 'ハッキョ', romaja: 'hakgyo', japanese: '学校', kanji: '學校',
    syllables: [
      { hangul: '학', katakana: 'ハッ' },
      { hangul: '교', katakana: 'キョ' },
    ],
  },
  {
    hangul: '시간', katakana: 'シガン', romaja: 'sigan', japanese: '時間', kanji: '時間',
    syllables: [
      { hangul: '시', katakana: 'シ' },
      { hangul: '간', katakana: 'ガン' },
    ],
  },
  {
    hangul: '사진', katakana: 'サジン', romaja: 'sajin', japanese: '写真', kanji: '寫眞',
    syllables: [
      { hangul: '사', katakana: 'サ' },
      { hangul: '진', katakana: 'ジン' },
    ],
  },
  {
    hangul: '전화', katakana: 'チョヌァ', romaja: 'jeonhwa', japanese: '電話', kanji: '電話',
    syllables: [
      { hangul: '전', katakana: 'チョン' },
      { hangul: '화', katakana: 'ファ' },
    ],
  },
  {
    hangul: '병원', katakana: 'ピョンウォン', romaja: 'byeongwon', japanese: '病院', kanji: '病院',
    syllables: [
      { hangul: '병', katakana: 'ピョン' },
      { hangul: '원', katakana: 'ウォン' },
    ],
  },
  {
    hangul: '은행', katakana: 'ウネン', romaja: 'eunhaeng', japanese: '銀行', kanji: '銀行',
    syllables: [
      { hangul: '은', katakana: 'ウン' },
      { hangul: '행', katakana: 'ヘン' },
    ],
  },
  {
    hangul: '약속', katakana: 'ヤクソク', romaja: 'yaksok', japanese: '約束', kanji: '約束',
    syllables: [
      { hangul: '약', katakana: 'ヤク' },
      { hangul: '속', katakana: 'ソク' },
    ],
  },
  {
    hangul: '질문', katakana: 'チルムン', romaja: 'jilmun', japanese: '質問', kanji: '質問',
    syllables: [
      { hangul: '질', katakana: 'チル' },
      { hangul: '문', katakana: 'ムン' },
    ],
  },
];
