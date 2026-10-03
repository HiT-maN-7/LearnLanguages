/**
 * Kana → Hepburn romaji for whole words, plus a lenient normalizer for checking typed answers.
 * Handles small っ (double the next consonant), ー and long vowels, ん, combos and katakana extras.
 */

export const toHiragana = (s: string) => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
export const toKatakana = (s: string) => s.replace(/[ぁ-ゖ]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0x60))

const MONO: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n', ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゃ: 'ya', ゅ: 'yu', ょ: 'yo',
}

const PAIRS: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ぢゃ: 'ja', ぢゅ: 'ju', ぢょ: 'jo',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo', ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo', ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo', りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  // katakana-only foreign sounds (after conversion to hiragana)
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', ふゅ: 'fyu',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du', てゅ: 'tyu', でゅ: 'dyu',
  うぃ: 'wi', うぇ: 'we', うぉ: 'wo', いぇ: 'ye',
  しぇ: 'she', じぇ: 'je', ちぇ: 'che', つぁ: 'tsa', つぃ: 'tsi', つぇ: 'tse', つぉ: 'tso',
  ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
}

/** Hepburn romaji. Long vowels are written doubled (コーヒー → koohii, がっこう → gakkou). */
export function toRomaji(text: string): string {
  const h = toHiragana(text)
  let out = ''
  let geminate = false
  let afterN = false
  for (let i = 0; i < h.length; i++) {
    const ch = h[i]
    if (ch === 'っ') {
      geminate = true
      continue
    }
    if (ch === 'ー') {
      out += out.match(/[aeiou](?=[^aeiou]*$)/)?.[0] ?? ''
      afterN = false
      continue
    }
    let r = PAIRS[h.slice(i, i + 2)]
    if (r) i++
    else r = MONO[ch] ?? ch
    if (geminate) {
      out += r.startsWith('ch') ? 't' : r[0]
      geminate = false
    }
    // ん before a vowel or y needs an apostrophe so "kin'en" ≠ "kinen".
    if (afterN && /^[aeiouy]/.test(r)) out += "'"
    out += r
    afterN = ch === 'ん'
  }
  return out
}

/**
 * Collapse spelling variants so "kōhī", "ko-hi-", "koohii", "gakkō" and "gakkou" all compare equal.
 * Kunrei-style spellings (si, tu, hu, zi, sya…) are also accepted; "ti"/"di" are left alone because
 * katakana ティ/ディ really are "ti"/"di".
 */
export function normalizeRomaji(input: string): string {
  let s = input.trim().toLowerCase().replace(/[\s'’.]/g, '')
  s = s.replace(/ā/g, 'aa').replace(/ī/g, 'ii').replace(/ū/g, 'uu').replace(/ē/g, 'ee').replace(/ō/g, 'oo')
  s = s.replace(/â/g, 'aa').replace(/î/g, 'ii').replace(/û/g, 'uu').replace(/ê/g, 'ee').replace(/ô/g, 'oo')
  // "-" after a vowel = long vowel (how people type ー)
  s = s.replace(/([aeiou])-+/g, '$1$1').replace(/-/g, '')
  s = s.replace(/ou/g, 'oo')
  s = s
    .replace(/sy([aueo])/g, 'sh$1')
    .replace(/(zy|jy)([aueo])/g, 'j$2')
    .replace(/(ty|cy)([aueo])/g, 'ch$2')
    .replace(/si/g, 'shi')
    .replace(/shhi/g, 'shi')
    .replace(/tu/g, 'tsu')
    .replace(/tssu/g, 'tsu')
    .replace(/(^|[^cs])hu/g, '$1fu')
    .replace(/zi/g, 'ji')
    .replace(/tch/g, 'cch')
    .replace(/nn(?=[^aeiouy]|$)/g, 'n')
  return s
}
