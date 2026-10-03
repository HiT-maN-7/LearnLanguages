import { toRomaji } from './romaji'

/**
 * Voice-engine speaker and style names come back in Japanese. These give a beginner something readable:
 * "まお · あまあま" → "Mao · amaama (sweet)".
 */

const STYLE_MEANINGS: Record<string, string> = {
  ノーマル: 'normal', ふつー: 'plain', ふつう: 'plain', あまあま: 'sweet', おちつき: 'calm', からかい: 'teasing',
  せつなめ: 'wistful', ねむたい: 'sleepy', ささやき: 'whisper', ヒソヒソ: 'murmur', ツンツン: 'grumpy', セクシー: 'sultry',
  ヘロヘロ: 'exhausted', なみだめ: 'teary', 喜び: 'happy', 怒り: 'angry', 悲しみ: 'sad', 楽しい: 'cheerful',
  元気: 'energetic', 落ち着き: 'calm', 囁き: 'whisper', 泣き: 'crying', 熱血: 'fiery', 不機嫌: 'grumpy', びくびく: 'nervous',
  恐怖: 'scared', しっとり: 'gentle', かなしみ: 'sad', 人間ver: 'human', ぬいぐるみver: 'plushie', アナウンス: 'announcer',
  読み聞かせ: 'storyteller', 第二形態: 'second form', ロリ: 'childlike', 覚醒: 'awakened', 実況風: 'commentator',
  おどろき: 'surprised', こわがり: 'timid', へろへろ: 'exhausted', ふわふわ: 'fluffy', 上機嫌: 'upbeat',
}

/** VOICEVOX character names written in kanji (kana names are romanized automatically). */
const SPEAKER_ROMAJI: Record<string, string> = {
  四国めたん: 'Shikoku Metan', ずんだもん: 'Zundamon', 春日部つむぎ: 'Kasukabe Tsumugi', 雨晴はう: 'Amehare Hau',
  波音リツ: 'Namine Ritsu', 玄野武宏: 'Kurono Takehiro', 白上虎太郎: 'Shirakami Kotarō', 青山龍星: 'Aoyama Ryūsei',
  冥鳴ひまり: 'Meimei Himari', 九州そら: 'Kyūshū Sora', もち子さん: 'Mochiko-san', 剣崎雌雄: 'Kenzaki Mesuo',
  後鬼: 'Goki', ちび式じい: 'Chibishiki Jii', 櫻歌ミコ: 'Ōka Miko', '小夜/SAYO': 'Sayo', 'ナースロボ＿タイプＴ': 'Nurse Robo Type T',
  '†聖騎士 紅桜†': 'Holy Knight Benizakura', 雀松朱司: 'Wakamatsu Akashi', 麒ヶ島宗麟: 'Kigashima Sōrin', 春歌ナナ: 'Haruka Nana',
  猫使アル: 'Nekotsuka Aru', 猫使ビィ: 'Nekotsuka Bī', 中国うさぎ: 'Chūgoku Usagi', 栗田まろん: 'Kurita Maron',
  あいえるたん: 'Aierutan', 満別花丸: 'Manbetsu Hanamaru', 琴詠ニア: 'Kotoyomi Nia', 中部つるぎ: 'Chūbu Tsurugi',
  離途: 'Rito', 黒沢冴白: 'Kurosawa Saehaku', ユーレイちゃん: 'Yūrei-chan', 東北ずん子: 'Tōhoku Zunko',
  東北きりたん: 'Tōhoku Kiritan', 東北イタコ: 'Tōhoku Itako', 青山流星: 'Aoyama Ryūsei',
}

const isKana = (s: string) => /^[ぁ-ヿーー・]+$/.test(s)
const cap = (s: string) => s.replace(/(^|\s)\S/g, c => c.toUpperCase())

export function speakerLabel(name: string): string {
  if (SPEAKER_ROMAJI[name]) return `${SPEAKER_ROMAJI[name]} (${name})`
  if (isKana(name)) return `${cap(toRomaji(name))} (${name})`
  return name
}

export function styleLabel(style: string): string {
  const meaning = STYLE_MEANINGS[style]
  const romaji = isKana(style) ? toRomaji(style) : ''
  if (meaning) return romaji && romaji !== meaning ? `${style} ${romaji} (${meaning})` : `${style} (${meaning})`
  return romaji ? `${style} ${romaji}` : style
}
