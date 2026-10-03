"""Pre-record every clip in public/audio/manifest.json with natural neural voices.

Uses edge-tts (Microsoft's neural voices, no API key). Existing files are skipped,
so re-running only fills in what's new. Run via `npm run audio`.

Alongside the audio we save where speech starts/ends (from the service's word
boundaries) into public/audio/timing.json. Some clips carry a junk noise tail after
the speech; the player cuts each clip at these timings so it never plays.
"""

import asyncio
import json
import sys
from pathlib import Path

import edge_tts

VOICES = {
    "nanami": "ja-JP-NanamiNeural",
    "keita": "ja-JP-KeitaNeural",
}
# Slow variants are re-spoken slowly by the voice itself, which sounds far more natural
# than time-stretching the normal clip in the browser.
SPEEDS = {"": "+0%", "-slow": "-40%"}
ROOT = Path(__file__).resolve().parent.parent / "public" / "audio"
CONCURRENCY = 6


async def render(sem: asyncio.Semaphore, voice: str, rate: str, text: str, out: Path, timing: dict) -> bool:
    async with sem:
        for attempt in range(3):
            try:
                audio = bytearray()
                words = []
                async for chunk in edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary").stream():
                    if chunk["type"] == "audio":
                        audio += chunk["data"]
                    elif chunk["type"] == "WordBoundary":
                        words.append((chunk["offset"], chunk["offset"] + chunk["duration"]))
                if not audio:
                    raise RuntimeError("no audio returned")
                tmp = out.with_suffix(".part")
                tmp.write_bytes(audio)
                tmp.replace(out)
                if words:  # 100ns ticks -> ms
                    timing[f"{out.parent.name}/{out.name}"] = [round(words[0][0] / 1e4), round(words[-1][1] / 1e4)]
                return True
            except Exception as e:  # network hiccups: back off and retry
                if attempt == 2:
                    print(f"  FAILED {voice} {text!r}: {e}", file=sys.stderr)
                    return False
                await asyncio.sleep(1.5 * (attempt + 1))
    return False


async def main() -> None:
    items = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    timing_file = ROOT / "timing.json"
    timing = json.loads(timing_file.read_text(encoding="utf-8")) if timing_file.exists() else {}
    sem = asyncio.Semaphore(CONCURRENCY)
    jobs = []
    for name, voice in VOICES.items():
        for suffix, rate in SPEEDS.items():
            folder = ROOT / (name + suffix)
            folder.mkdir(parents=True, exist_ok=True)
            for it in items:
                out = folder / it["file"]
                # Re-record clips that predate timing data, too.
                if not out.exists() or f"{folder.name}/{it['file']}" not in timing:
                    jobs.append(render(sem, voice, rate, it["text"], out, timing))
    if not jobs:
        print("audio: everything already recorded")
        return
    print(f"audio: recording {len(jobs)} clips...")
    results = await asyncio.gather(*jobs)
    timing_file.write_text(json.dumps(timing, sort_keys=True), encoding="utf-8")
    print(f"audio: {sum(results)} ok, {len(results) - sum(results)} failed")


if __name__ == "__main__":
    asyncio.run(main())
