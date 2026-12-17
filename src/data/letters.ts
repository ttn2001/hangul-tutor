// letters.ts — 学習対象の字母データ
//
// katakana は「日本語話者向けの発音の目安」、romaja は文化観光部2000年式
// (Revised Romanization)、noteJa は日本語との違いを中心にした短い解説。
// チャート・フラッシュカード・クイズはすべてこのデータを参照する。

export type LetterType = 'consonant' | 'tense' | 'vowel' | 'compound';

export interface Letter {
  id: string;
  hangul: string;
  type: LetterType;
  katakana: string;
  romaja: string;
  noteJa: string;
}

export const LETTERS: Letter[] = [
  // ---------- 基本子音 14 ----------
  { id: 'g', hangul: 'ㄱ', type: 'consonant', katakana: 'カ / ガ', romaja: 'g', noteJa: 'カ行の音。語頭では「カ」に近く、母音と母音の間では「ガ」に濁る。終声では「ク」と発音される。' },
  { id: 'n', hangul: 'ㄴ', type: 'consonant', katakana: 'ナ', romaja: 'n', noteJa: 'ナ行の音。日本語の「ナ」とほぼ同じ。終声では「ン」になる。' },
  { id: 'd', hangul: 'ㄷ', type: 'consonant', katakana: 'タ / ダ', romaja: 'd', noteJa: 'タ行の音。語頭は「タ」、母音の間では「ダ」に濁る。ㅑ・ㅕ・ㅣ の前では口蓋化して「チャ・チョ・チ」に近くなる。終声では「ッ（t）」。' },
  { id: 'r', hangul: 'ㄹ', type: 'consonant', katakana: 'ラ', romaja: 'r / l', noteJa: '日本語のラ行に似た「はじき音（フラップ）」。語頭・中声の前ではラ行らしく聞こえるが、終声では舌先を歯茎につけた l の音になる。日本語のラ行とは舌の動きが少し違う。' },
  { id: 'm', hangul: 'ㅁ', type: 'consonant', katakana: 'マ', romaja: 'm', noteJa: 'マ行の音。日本語の「マ」とほぼ同じ。終声では「ム（m）」と唇を閉じる。' },
  { id: 'b', hangul: 'ㅂ', type: 'consonant', katakana: 'パ / バ', romaja: 'b', noteJa: 'パ行とバ行の中間のような音（平音）。語頭は息の少ない「パ」、母音の間では「バ」に濁る。終声では「プ（p）」。' },
  { id: 's', hangul: 'ㅅ', type: 'consonant', katakana: 'サ', romaja: 's', noteJa: 'サ行の音。ただし ㅣ や ㅑㅕㅛㅠ の前では「シ・シャ・ショ・シュ」に変わる（口蓋化）。終声では「ッ（t）」。' },
  { id: 'ng', hangul: 'ㅇ', type: 'consonant', katakana: '（無音）/ ン', romaja: '– / ng', noteJa: '初声（語頭）では音を持たない「空き枠」で、母音だけが発音される。終声では「ン（ng）」— 日本語の「ん」より舌の奥で響く鼻音になる。' },
  { id: 'j', hangul: 'ㅈ', type: 'consonant', katakana: 'チャ', romaja: 'j', noteJa: 'チャ行の平音。日本語の「チャ」より息が少なく柔らかい。終声では「ッ（t）」。' },
  { id: 'ch', hangul: 'ㅊ', type: 'consonant', katakana: 'チャ（激音）', romaja: 'ch', noteJa: 'ㅈ に息を強く添えた激音。日本語の「チャ」と息の量が違うだけで、口の形は同じ。濃音 ㅉ との三つ組（ㅈ・ㅊ・ㅉ）の聞き分けが日本語話者の難所。' },
  { id: 'k', hangul: 'ㅋ', type: 'consonant', katakana: 'カ（激音）', romaja: 'k', noteJa: 'ㄱ の激音。息を強く吐きながら「カ」。平音 ㄱ・濃音 ㄲ と三つ組になる。' },
  { id: 't', hangul: 'ㅌ', type: 'consonant', katakana: 'タ（激音）', romaja: 't', noteJa: 'ㄷ の激音。息を強く吐きながら「タ」。ㅑ・ㅕ・ㅣ の前では「チャ・チョ・チ」に近くなる。終声では「ッ（t）」。' },
  { id: 'p', hangul: 'ㅍ', type: 'consonant', katakana: 'パ（激音）', romaja: 'p', noteJa: 'ㅂ の激音。息を強く吐きながら「パ」。平音 ㅂ・濃音 ㅃ と三つ組になる。終声では「プ（p）」。' },
  { id: 'h', hangul: 'ㅎ', type: 'consonant', katakana: 'ハ', romaja: 'h', noteJa: 'ハ行の音。日本語の「ハ」とほぼ同じ。終声では「ッ（t）」に変わる。' },

  // ---------- 濃音（激音でも平音でもない、息を出さず強く発音する音）5 ----------
  { id: 'kk', hangul: 'ㄲ', type: 'tense', katakana: 'ッカ', romaja: 'kk', noteJa: '濃音。息を出さず、喉を締めて「ッカ」と鋭く発音する。日本語にない音で、平音 ㄱ・激音 ㅋ との三つ組の聞き分けが最難関。終声では「ク」。' },
  { id: 'tt', hangul: 'ㄸ', type: 'tense', katakana: 'ッタ', romaja: 'tt', noteJa: 'ㄷ の濃音。息なしで「ッタ」。日本語の促音「っ」に続くタ行がイメージに近い。' },
  { id: 'pp', hangul: 'ㅃ', type: 'tense', katakana: 'ッパ', romaja: 'pp', noteJa: 'ㅂ の濃音。唇を強く閉じて息なしで「ッパ」。' },
  { id: 'ss', hangul: 'ㅆ', type: 'tense', katakana: 'ッサ', romaja: 'ss', noteJa: 'ㅅ の濃音。息なしで歯の間から鋭く「ッサ」。ㅣ の前では「ッシ」。終声では「ッ（t）」。' },
  { id: 'jj', hangul: 'ㅉ', type: 'tense', katakana: 'ッチャ', romaja: 'jj', noteJa: 'ㅈ の濃音。息なしで「ッチャ」。平音 ㅈ・激音 ㅊ との区別が重要。' },

  // ---------- 基本母音 10 ----------
  { id: 'a', hangul: 'ㅏ', type: 'vowel', katakana: 'ア', romaja: 'a', noteJa: '日本語の「ア」とほぼ同じ。明るく口を開ける。' },
  { id: 'ya', hangul: 'ㅑ', type: 'vowel', katakana: 'ヤ', romaja: 'ya', noteJa: '「ヤ」。ㅏ に y の頭音が付いた形。' },
  { id: 'eo', hangul: 'ㅓ', type: 'vowel', katakana: 'オ（開く）', romaja: 'eo', noteJa: 'ㅗ との区別が日本語話者の難所。ㅓ は口を大きく縦に開けて短く「オ」。日本語の「オ」より開いた、曖昧な音。' },
  { id: 'yeo', hangul: 'ㅕ', type: 'vowel', katakana: 'ヨ（開く）', romaja: 'yeo', noteJa: 'ㅓ の y 音版。口を開けて「ヨ」。' },
  { id: 'o', hangul: 'ㅗ', type: 'vowel', katakana: 'オ（丸める）', romaja: 'o', noteJa: '唇を丸めて前に突き出して「オ」。ㅓ（開くオ）との対比で覚える。' },
  { id: 'yo', hangul: 'ㅛ', type: 'vowel', katakana: 'ヨ', romaja: 'yo', noteJa: '唇を丸めて「ヨ」。ㅕ（開くヨ）と対になる。' },
  { id: 'u', hangul: 'ㅜ', type: 'vowel', katakana: 'ウ', romaja: 'u', noteJa: '唇を丸めて「ウ」。日本語のウより唇をしっかり丸める。' },
  { id: 'yu', hangul: 'ㅠ', type: 'vowel', katakana: 'ユ', romaja: 'yu', noteJa: '「ユ」。ㅜ の y 音版。' },
  { id: 'eu', hangul: 'ㅡ', type: 'vowel', katakana: 'ウ（平たい）', romaja: 'eu', noteJa: '日本語にない母音。唇を平たく横に引き、丸めずに「ウ」。イとウの中間のような音になる。' },
  { id: 'i', hangul: 'ㅣ', type: 'vowel', katakana: 'イ', romaja: 'i', noteJa: '日本語の「イ」とほぼ同じ。' },

  // ---------- 複合母音 11 ----------
  { id: 'ae', hangul: 'ㅐ', type: 'compound', katakana: 'エ', romaja: 'ae', noteJa: '「エ」。現代のソウルでは ㅔ とほぼ同音に合流している。' },
  { id: 'yae', hangul: 'ㅒ', type: 'compound', katakana: 'イェ', romaja: 'yae', noteJa: '「イェ」。ㅐ の y 音版。日常語ではあまり現れない。' },
  { id: 'ye', hangul: 'ㅖ', type: 'compound', katakana: 'イェ', romaja: 'ye', noteJa: '「イェ」。ㅒ と同音。시계（時計）のような語に現れる。' },
  { id: 'e', hangul: 'ㅔ', type: 'compound', katakana: 'エ', romaja: 'e', noteJa: '「エ」。ㅐ との発音差は現代ソウル方言ではほぼ消えているが、つづりでは区別する。' },
  { id: 'wa', hangul: 'ㅘ', type: 'compound', katakana: 'ワ', romaja: 'wa', noteJa: 'ㅗ＋ㅏ の二重母音。「ワ」と一息で発音する。' },
  { id: 'wae', hangul: 'ㅙ', type: 'compound', katakana: 'ウェ', romaja: 'wae', noteJa: 'ㅗ＋ㅐ。「ウェ」。ㅚ・ㅞ と同音に合流しつつある。' },
  { id: 'oe', hangul: 'ㅚ', type: 'compound', katakana: 'ウェ / エ', romaja: 'oe', noteJa: 'もともと「オイ」に近い音だったが、現代では「ウェ」と発音されることが多い。' },
  { id: 'wo', hangul: 'ㅝ', type: 'compound', katakana: 'ウォ', romaja: 'wo', noteJa: 'ㅜ＋ㅓ。「ウォ」と一息で。' },
  { id: 'we', hangul: 'ㅞ', type: 'compound', katakana: 'ウェ', romaja: 'we', noteJa: 'ㅜ＋ㅔ。「ウェ」。ㅙ・ㅚ と同音グループ。' },
  { id: 'wi', hangul: 'ㅟ', type: 'compound', katakana: 'ウィ', romaja: 'wi', noteJa: 'ㅜ＋ㅣ。唇を丸めたまま「ウィ」と一息で発音する。' },
  { id: 'ui', hangul: 'ㅢ', type: 'compound', katakana: 'ウイ', romaja: 'ui', noteJa: 'ㅡ＋ㅣ。「ウイ」。語頭では「ウイ」、子音の後では「イ」に近づくこともある特殊な母音。' },
];

/** 文字種ごとの見出し（チャート表示用） */
export const TYPE_LABELS: Record<LetterType, string> = {
  consonant: '基本子音（14）',
  tense: '濃音（5）',
  vowel: '基本母音（10）',
  compound: '複合母音（11）',
};

// ---------- 終声（パッチム） ----------
// 終声に使える字母は27あるが、実際の発音は7つの代表音に集約される。

export interface FinalJamo {
  jamo: string;
  group: string; // 代表音グループ（例: 'k'）
  katakana: string; // 代表音のカタカナ目安
}

export const FINALS: FinalJamo[] = [
  { jamo: 'ㄱ', group: 'k', katakana: 'ク' },
  { jamo: 'ㄲ', group: 'k', katakana: 'ク' },
  { jamo: 'ㅋ', group: 'k', katakana: 'ク' },
  { jamo: 'ㄳ', group: 'k', katakana: 'ク' },
  { jamo: 'ㄴ', group: 'n', katakana: 'ン' },
  { jamo: 'ㄵ', group: 'n', katakana: 'ン' },
  { jamo: 'ㄶ', group: 'n', katakana: 'ン' },
  { jamo: 'ㄷ', group: 't', katakana: 'ッ' },
  { jamo: 'ㅅ', group: 't', katakana: 'ッ' },
  { jamo: 'ㅆ', group: 't', katakana: 'ッ' },
  { jamo: 'ㅈ', group: 't', katakana: 'ッ' },
  { jamo: 'ㅊ', group: 't', katakana: 'ッ' },
  { jamo: 'ㅌ', group: 't', katakana: 'ッ' },
  { jamo: 'ㅎ', group: 't', katakana: 'ッ' },
  { jamo: 'ㄹ', group: 'l', katakana: 'ル' },
  { jamo: 'ㄺ', group: 'l', katakana: 'ル' },
  { jamo: 'ㄼ', group: 'l', katakana: 'ル' },
  { jamo: 'ㄽ', group: 'l', katakana: 'ル' },
  { jamo: 'ㄾ', group: 'l', katakana: 'ル' },
  { jamo: 'ㅀ', group: 'l', katakana: 'ル' },
  { jamo: 'ㅁ', group: 'm', katakana: 'ム' },
  { jamo: 'ㄻ', group: 'm', katakana: 'ム' },
  { jamo: 'ㅂ', group: 'p', katakana: 'プ' },
  { jamo: 'ㅍ', group: 'p', katakana: 'プ' },
  { jamo: 'ㅄ', group: 'p', katakana: 'プ' },
  { jamo: 'ㄿ', group: 'p', katakana: 'プ' },
  { jamo: 'ㅇ', group: 'ng', katakana: 'ン' },
];
