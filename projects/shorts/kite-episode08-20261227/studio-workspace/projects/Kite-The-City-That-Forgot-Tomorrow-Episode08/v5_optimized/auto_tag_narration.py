import json, pathlib, re

V5 = pathlib.Path(__file__).parent
PROJ = V5.parent
vt = json.loads((PROJ / "voice-timeline.json").read_text(encoding="utf-8"))
wa = json.loads((PROJ / "word-alignment.json").read_text(encoding="utf-8"))

# Map keywords -> (tag_type, prop/character, action, preferred_shot_size, focus_owner)
RULES = [
    (r"calendar|blank", "prop", "BlankCalendarBoard", "page_flip", "wide", "calendar"),
    (r"today|street\s+sign", "prop", "TodayStreetSign", "sign_reveal", "insert", "sign"),
    (r"eleven|fifty-nine|twelve|clock", "prop", "ClockDialSign", "clock_tremble", "insert", "clock"),
    (r"bakery|flour|loaves", "prop", "FlourSacks", "bakery_pan", "wide", "bakery"),
    (r"office|desk|compass", "prop", "BrassCompass", "compass_spin", "insert", "compass"),
    (r"mina", "char", "Mina", "mina_feature", "medium", "mina"),
    (r"gear\s+tooth|golden\s+tooth", "prop", "GoldenGearTooth", "tooth_glow", "insert", "tooth"),
    (r"bridge|gust|wind", "env", "StoneBridge", "pages_whip", "wide", "bridge"),
    (r"iron\s+bar|door", "prop", "TowerIronBar", "bar_lift", "full", "door"),
    (r"vault|brass\s+wheels|main\s+gear", "env", "MainBrassGear", "gear_turn", "wide", "gears"),
    (r"clicked|hoisted", "action", "GoldenGearTooth", "tooth_click", "insert", "tooth"),
    (r"orin|caretaker|lantern", "char", "CaretakerOrin", "orin_lantern", "medium", "orin"),
    (r"bell|rope|chime", "prop", "RealBronzeBell", "bell_swing", "wide", "bell"),
    (r"picnic|sunrise|chalk", "prop", "BlankCalendarBoard", "picnic_reveal", "wide", "town"),
    (r"bread|basket", "prop", "BreadBasket", "bread_share", "insert", "bread"),
]

# Normalize word list from word-alignment.json
words = wa if isinstance(wa, list) else wa.get("words", [])
def find_word_time(t0, t1, pattern):
    rx = re.compile(pattern, re.I)
    for w in words:
        ws = float(w.get("start", w.get("s", 0)))
        wt = str(w.get("word", w.get("w", "")))
        if t0 - 0.15 <= ws <= t1 + 0.15 and rx.search(wt):
            return round(ws, 3)
    return round((t0 + t1) * 0.5, 3)

tagged_beats = []
focus_counts = {}
for line in vt["lines"]:
    s, e, txt, key = float(line["start"]), float(line["end"]), line["text"], line["key"]
    hits = []
    for pat, ttype, target, action, shot_size, owner in RULES:
        if re.search(pat, txt, re.I):
            hits.append({
                "at": find_word_time(s, e, pat.split("|")[0]),
                "type": ttype,
                "target": target,
                "action": action,
                "shotSize": shot_size,
                "focus": owner,
            })
    hits.sort(key=lambda h: h["at"])
    primary_focus = hits[0]["focus"] if hits else "town"
    focus_counts[primary_focus] = focus_counts.get(primary_focus, 0) + 1
    tagged_beats.append({
        "index": line["index"],
        "key": key,
        "start": round(s, 3),
        "end": round(e, 3),
        "text": txt,
        "tags": hits,
    })

out = {
    "duration": round(float(vt["duration"]), 3),
    "beatCount": len(tagged_beats),
    "totalTags": sum(len(b["tags"]) for b in tagged_beats),
    "primaryFocusDistribution": focus_counts,
    "beats": tagged_beats,
}
(V5 / "narration-tags.json").write_text(json.dumps(out, indent=2), encoding="utf-8")
print(f"AUTO-TAGGED {out['beatCount']} beats -> {out['totalTags']} word-anchored tags!")
print("Focus distribution:", focus_counts)
