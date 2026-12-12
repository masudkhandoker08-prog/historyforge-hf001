#!/usr/bin/env python3
"""Transcribe the master VO and build deterministic HyperFrames clips/captions."""
from __future__ import annotations
import html
import json
import re
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROJECT = ROOT / "projects" / "sarah-geer"
AUDIO = PROJECT / "assets" / "audio" / "sarah-geer-voiceover.wav"
INDEX = PROJECT / "index.html"
EXPECTED_SECONDS = 73.05

def audio_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as wav:
        return wav.getnframes() / float(wav.getframerate())

def clean_token(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", value.lower())

def first_match(words, terms, default):
    terms = {clean_token(term) for term in terms}
    for item in words:
        if clean_token(item["text"]) in terms:
            return float(item["start"])
    return float(default)

def main():
    if not AUDIO.exists():
        raise SystemExit(f"Missing master voiceover: {AUDIO}")
    duration = audio_duration(AUDIO)
    if abs(duration - EXPECTED_SECONDS) > 0.35:
        raise SystemExit(f"Voiceover is {duration:.2f}s; expected {EXPECTED_SECONDS:.2f}s. Do not silently retime.")

    from faster_whisper import WhisperModel
    model = WhisperModel("tiny.en", device="cpu", compute_type="int8")
    segments, info = model.transcribe(
        str(AUDIO), language="en", word_timestamps=True,
        vad_filter=False, beam_size=5
    )
    words = []
    transcript_parts = []
    for segment in segments:
        if segment.text.strip():
            transcript_parts.append(segment.text.strip())
        for word in (segment.words or []):
            token = word.word.strip()
            if token:
                words.append({
                    "text": token,
                    "start": round(max(0.0, float(word.start)), 3),
                    "end": round(min(duration, float(word.end)), 3)
                })
    if len(words) < 90:
        raise SystemExit(f"Only {len(words)} words were detected; stop rather than render bad captions.")

    # Locate each visual beat from the actual spoken narration.
    raw = [
        0.0,
        max(4.2, first_match(words, ["Sarah", "friend", "thirteen"], 7.0)),
        first_match(words, ["walk", "downtown", "evening"], 15.0),
        first_match(words, ["found", "firefighter", "fence"], 24.0),
        first_match(words, ["DNA", "profile", "2003"], 33.0),
        first_match(words, ["FBI", "genealogy", "brothers"], 43.0),
        first_match(words, ["cigarette", "discarded", "butt"], 51.0),
        first_match(words, ["arrested", "arrest", "2024"], 60.0),
        first_match(words, ["guilty", "jury", "sentence", "life"], 67.0),
    ]
    # Keep each beat readable and leave enough time for the closing reveal.
    starts = [0.0]
    for i, value in enumerate(raw[1:], start=1):
        lower = starts[-1] + 2.0
        upper = duration - (len(raw) - 1 - i) * 2.0 - 0.25
        starts.append(round(min(max(value, lower), upper), 3))
    starts[-1] = min(starts[-1], duration - 5.0)

    scenes = [
        ("town-dusk", "video", "assets/footage/town-dusk.mp4", "CLOVERDALE · MAY 1982"),
        ("sarah-portrait", "paper", "assets/stills/sarah-geer.jpg", "SARAH GEER · AGE 13"),
        ("town-night", "video", "assets/footage/town-night.mp4", "THE LAST WALK DOWNTOWN"),
        ("forensic-scene", "video", "assets/footage/forensic-scene.mp4", "THE CASE WENT COLD"),
        ("forensic-close", "dna", "", "DNA PROFILE · 2003"),
        ("family-tree", "graphic", "", "FBI FAMILIAL GENEALOGY · 2021"),
        ("cigarette", "video", "assets/footage/cigarette.mp4", "THE DISCARDED CIGARETTE"),
        ("arrest-photo", "paper", "assets/stills/unick-arrest.jpg", "JAMES UNICK · ARRESTED JULY 2024"),
        ("final-portrait", "paper", "assets/stills/sarah-geer.jpg", "44 YEARS LATER · JUSTICE"),
    ]

    scene_html = []
    tween_js = []
    credits = []
    for i, (slug, kind, src, label) in enumerate(scenes):
        start = starts[i]
        end = starts[i + 1] if i + 1 < len(starts) else duration
        span = max(0.25, end - start)
        safe_id = "scene-" + slug
        if kind == "graphic":
            markup = f"""
    <div id="{safe_id}" class="clip scene-media paper-board family-graphic" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="0">
      <div class="paper-stack">
        <div class="paper-back"></div>
        <div class="paper-sheet genealogy-sheet">
          <div class="paper-kicker">FBI · INVESTIGATIVE GENETIC GENEALOGY · 2021</div>
          <div class="genealogy-title">FOUR BROTHERS</div>
          <div class="genealogy-sub">THE 2003 DNA PROFILE NARROWED THE SEARCH</div>
          <div class="genealogy-branch"></div>
          <div class="genealogy-row">
            <div class="genealogy-node">BROTHER 01<small>FAMILY TREE LEAD</small></div>
            <div class="genealogy-node">BROTHER 02<small>FAMILY TREE LEAD</small></div>
            <div class="genealogy-node highlight">JAMES UNICK<small>ONE OF FOUR BROTHERS</small></div>
            <div class="genealogy-node">BROTHER 04<small>FAMILY TREE LEAD</small></div>
          </div>
          <div class="genealogy-note">The family-tree lead was not the final proof. A discarded cigarette later provided the confirming DNA match.</div>
          <div class="paper-stamp">CASE RECONSTRUCTION</div>
        </div>
        <div class="paper-tape"></div>
      </div>
    </div>"""
        elif kind == "dna":
            markup = f"""
    <div id="{safe_id}" class="clip scene-media paper-board" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="0">
      <div class="paper-stack">
        <div class="paper-back"></div>
        <div class="paper-sheet dna-sheet">
          <div class="paper-kicker">CALIFORNIA DOJ · FORENSIC BREAKTHROUGH</div>
          <div class="dna-title">DNA PROFILE</div>
          <div class="dna-sub">DEVELOPED FROM PRESERVED EVIDENCE · 2003</div>
          <div class="dna-helix"><div class="dna-rungs"></div></div>
          <div class="dna-warning">EXPLAINER GRAPHIC · NOT THE ORIGINAL LAB REPORT</div>
          <div class="paper-detail">The profile had no match in the law-enforcement databases available at the time.</div>
          <div class="paper-stamp">CASE FILE · 2003</div>
        </div>
        <div class="paper-tape"></div>
      </div>
    </div>"""
        elif kind == "paper":
            detail = ("Sonoma County District Attorney's Office · verified case photograph"
                      if slug == "sarah-portrait" else
                      "Cloverdale Police Department · official July 23, 2024 arrest photograph"
                      if slug == "arrest-photo" else
                      "Sarah Geer · the case that remained unsolved for 44 years")
            stamp = ("1982 · ARCHIVAL PHOTO" if slug == "sarah-portrait" else
                     "2024 · OFFICIAL PHOTO" if slug == "arrest-photo" else "FEBRUARY 2026 · VERDICT")
            markup = f"""
    <div id="{safe_id}" class="clip scene-media paper-collage" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="0">
      <div class="paper-stack">
        <div class="paper-back"></div>
        <div class="paper-sheet">
          <div class="paper-kicker">HISTORYFORGE · VERIFIED CASE ARCHIVE</div>
          <div class="paper-photo-frame"><div class="paper-photo" role="img" aria-label="Verified case photograph" style="background-image:url('{src}')"></div></div>
          <div class="paper-headline">{html.escape(label)}</div>
          <div class="paper-detail">{html.escape(detail)}</div>
          <div class="paper-stamp">{stamp}</div>
        </div>
        <div class="paper-tape"></div>
      </div>
    </div>"""
        else:
            label_id = f"label-{slug}"
            markup = f"""
    <video id="{safe_id}" class="clip scene-media footage-video" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="0" src="{src}" muted playsinline preload="auto"></video>
    <div id="{label_id}" class="clip footage-paper-label" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="9"><strong>{html.escape(label)}</strong><small>ILLUSTRATIVE B-ROLL · NOT ORIGINAL CASE FOOTAGE</small></div>"""
        scene_html.append(markup)
        if kind == "video":
            tween_js.append(
                f'    tl.fromTo("#{safe_id}", {{ opacity: 0, scale: 1.10, x: -18 }}, '
                f'{{ opacity: 1, scale: 1.025, x: 0, duration: 0.82, ease: "power2.out" }}, {start:.3f});'
            )
            tween_js.append(
                f'    tl.fromTo("#label-{slug}", {{ opacity: 0, y: 26, rotation: -2 }}, '
                f'{{ opacity: 1, y: 0, rotation: -1, duration: 0.48, ease: "power2.out" }}, {start + 0.18:.3f});'
            )
            tween_js.append(
                f'    tl.to("#label-{slug}", {{ opacity: 0, duration: 0.24 }}, {max(start, end - 0.24):.3f});'
            )
        else:
            tween_js.append(
                f'    tl.fromTo("#{safe_id}", {{ opacity: 0, y: 72, scale: 0.94, rotation: 1.8 }}, '
                f'{{ opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.72, ease: "power3.out" }}, {start:.3f});'
            )
            tween_js.append(
                f'    tl.fromTo("#{safe_id} .paper-sheet", {{ y: 28, rotation: -2.5 }}, '
                f'{{ y: 0, rotation: -0.5, duration: 0.9, ease: "power2.out" }}, {start + 0.08:.3f});'
            )
        if span > 0.5:
            tween_js.append(f'    tl.to("#{safe_id}", {{ opacity: 0, duration: 0.28, ease: "power1.in" }}, {max(start, end - 0.28):.3f});')
        if slug == "sarah-portrait":
            credits.append(f'    <div id="credit-sarah" class="clip photo-credit" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="7">PHOTO: SONOMA COUNTY DISTRICT ATTORNEY\'S OFFICE VIA ABC NEWS</div>')
        if slug == "arrest-photo":
            credits.append(f'    <div id="credit-arrest" class="clip photo-credit" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="7">JULY 2024 ARREST PHOTO · CLOVERDALE POLICE DEPARTMENT VIA ABC NEWS</div>')

    caption_html = []
    caption_tweens = []
    emphasis = {"dna", "cigarette", "guilty", "life", "unick", "44"}
    for i, item in enumerate(words):
        start = float(item["start"])
        next_start = float(words[i + 1]["start"]) if i + 1 < len(words) else duration
        end = min(duration, max(start + 0.12, next_start))
        span = min(1.35, max(0.12, end - start))
        token = item["text"]
        cls = "word-caption emphasis" if clean_token(token) in emphasis else "word-caption"
        wid = f"word-{i:03d}"
        caption_html.append(
            f'    <div id="{wid}" class="clip {cls}" data-start="{start:.3f}" data-duration="{span:.3f}" data-track-index="20"><span>{html.escape(token.upper())}</span></div>'
        )
        caption_tweens.append(
            f'    tl.fromTo("#{wid}", {{ opacity: 0, y: 16, scale: 0.94 }}, '
            f'{{ opacity: 1, y: 0, scale: 1, duration: 0.10, ease: "power3.out" }}, {start:.3f});'
        )

    # Footage wrappers carry their own visible illustrative-b-roll label.
    labels = []

    # Reveal the opening and the final verdict; the word captions remain separate, with no box.
    tween_js.extend([
        '    tl.fromTo("#opening-title", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 0.18);',
        '    tl.to("#opening-title", { opacity: 0, duration: 0.28 }, 5.05);',
        '    tl.fromTo("#case-location", { opacity: 0, y: 12 }, { opacity: 0.95, y: 0, duration: 0.35 }, 5.45);',
        f'    tl.fromTo("#verdict-card", {{ opacity: 0, y: 24 }}, {{ opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }}, {max(0,duration-6.0):.3f});',
    ])
    for c in credits:
        m = re.search(r'id="([^"]+)"', c)
        start_match = re.search(r'data-start="([0-9.]+)"', c)
        if m and start_match:
            credit_start = float(start_match.group(1))
            tween_js.append(f'    tl.fromTo("#{m.group(1)}", {{ opacity: 0 }}, {{ opacity: 0.9, duration: 0.25 }}, {credit_start:.3f});')

    html_doc = INDEX.read_text(encoding="utf-8")
    replacements = {
        "<!-- SCENE_CLIPS -->": "\n".join(scene_html + credits + labels),
        "<!-- CAPTION_CLIPS -->": "\n".join(caption_html),
        "<!-- PHOTO_CREDITS -->": "",
        "<!-- TIMELINE_TWEENS -->": "\n".join(tween_js + caption_tweens),
    }
    for marker, value in replacements.items():
        if marker not in html_doc:
            raise SystemExit(f"Composition placeholder missing: {marker}")
        html_doc = html_doc.replace(marker, value)
    INDEX.write_text(html_doc, encoding="utf-8")

    generated = PROJECT / "generated"
    generated.mkdir(exist_ok=True)
    (generated / "transcript.txt").write_text(" ".join(transcript_parts).strip() + "\n", encoding="utf-8")
    (generated / "word-timings.json").write_text(json.dumps(words, indent=2), encoding="utf-8")
    (generated / "scene-timings.json").write_text(json.dumps([
        {"id": scenes[i][0], "start": starts[i], "end": starts[i+1] if i+1 < len(starts) else duration}
        for i in range(len(scenes))
    ], indent=2), encoding="utf-8")
    print(f"Transcribed {len(words)} words; audio {duration:.2f}s; scene starts: {starts}")

if __name__ == "__main__":
    main()
