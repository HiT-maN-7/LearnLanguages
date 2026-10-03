# 日本語 with a rude sensei

A personal Japanese trainer. Runs locally: React + Vite front end, progress in your local MySQL, natural pre-recorded voices.

## Run

```
npm run dev
```

Open http://localhost:5173. To use it from your phone on the same Wi-Fi, run `npm run dev -- --host` and open the "Network" URL it prints. Phone and PC share the same progress.

## Setup after cloning

1. Copy `.env.example` to `.env` and fill in your MySQL login. The app creates its own `nihongo` database and never touches any other.
2. `npm run setup`: installs npm packages, creates the Python `.venv`, installs `edge-tts`, and records every voice clip into `public/audio/` (about 5 minutes, needs internet once). Requires Node and Python 3.

The recordings aren't in git (`public/audio/` is ignored) because this one command regenerates them.

## Audio

- **Natural (default):** Microsoft neural voices Nanami (female) and Keita (male), pre-recorded by `npm run audio` in normal and slow speeds. Re-run it after adding words; it only records what's new.
- Playback runs through Web Audio: clips are decoded once, trimmed to the speech (using the word timings saved in `public/audio/timing.json`), loudness-matched, and faded. That's why it's instant and both voices sound equally loud.
- **AivisSpeech / VOICEVOX (optional):** free local engines with many more voices. Install one, keep it running, and pick it in Settings. Vite proxies `/aivis` → `127.0.0.1:10101` and `/voicevox` → `127.0.0.1:50021`.

## Layout

| Path | What |
|---|---|
| `server/` | MySQL schema + `/api/*` routes, served by the Vite dev server (FSRS scheduling runs here) |
| `src/data/hiragana.ts`, `katakana.ts` | Lessons per script: kana, mnemonics, look-alikes, example words |
| `src/data/kana.ts` | Both decks together: lookups, unlock order (katakana after the 46 basic hiragana) |
| `src/lib/romaji.ts` | Kana → romaji for whole words (っ, long vowels) and lenient answer matching |
| `src/lib/sensei.ts` | All of Sensei's lines (3 roast levels) |
| `src/lib/speech.ts` | Audio engine |
| `src/lib/quiz.ts` | Question generation, distractors, romaji checking |
| `src/screens/` | Home, Lesson, Review, Chart, Stats, Settings |
| `scripts/` | Audio manifest + recorder |

Backups: Settings → Your data → Export / Restore (JSON).

## Accounts

Everyone using the app gets their own account (username + password, stored as a scrypt hash in MySQL). Cards, reviews, streaks, settings and the exam result are all per account. Log out or switch from the avatar menu (top right); change your display name or password in Settings.
