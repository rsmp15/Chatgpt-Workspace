import json, pathlib

P = pathlib.Path(__file__).parent
vt = json.loads((P / "voice-timeline.json").read_text(encoding="utf-8"))
D = float(vt["duration"])

KEYS = {
    "TOWN", "CALENDAR", "BLANK", "TOMORROW", "TODAY", "ELEVEN", "FIFTY-NINE",
    "KITE", "COURIER", "COMPASS", "CLOCKTOWER", "MINA", "GOLDEN", "GEAR",
    "TOOTH", "JAMMED", "BRIDGE", "SATCHEL", "FROZEN", "ORIN", "LANTERN",
    "MIDNIGHT", "BELL", "STORM", "BRAVE", "CHIME", "ROPE", "SUNRISE", "PICNIC", "SCARY",
}

def fmt_ass(t):
    t = max(0.0, t)
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

# Prefer actual Whisper word alignment if available; otherwise exact line-ratio fallback
align_path = P / "word-alignment.json"
words = []
if align_path.exists():
    data = json.loads(align_path.read_text(encoding="utf-8"))
    for ch in data.get("chunks", []):
        ts = ch.get("timestamp")
        if ts and ts[0] is not None:
            st = float(ts[0])
            en = float(ts[1]) if ts[1] is not None else st + 0.18
            txt = ch.get("text", "").strip()
            if txt:
                words.append({"w": txt, "s": st, "e": en})

if not words:
    raise RuntimeError("No Whisper word timestamps found in word-alignment.json")

# One-word / short-group punchy captions (720x1280 PlayRes matching native capture!)
header = """[Script Info]
ScriptType: v4.00+
PlayResX: 720
PlayResY: 1280
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Arial Black,50,&H00FFFFFF,&H0000E6FF,&H00000000,&H90000000,-1,0,0,0,100,100,1,0,1,5,3,2,46,46,245,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

events = []
for i, w in enumerate(words):
    st = w["s"]
    en = words[i + 1]["s"] if i + 1 < len(words) else min(D, w["e"] + 0.35)
    if en <= st:
        en = st + 0.08
    raw = w["w"].upper().replace("{", "").replace("}", "")
    bare = raw.strip(".,!?;:\"'")
    if bare in KEYS:
        text = f"{{\\c&H0000E6FF&\\fscx110\\fscy110\\t(0,65,\\fscx100\\fscy100)}}{raw}{{\\c&H00FFFFFF&\\fscx100\\fscy100}}"
    else:
        text = raw
    events.append(f"Dialogue: 1,{fmt_ass(st)},{fmt_ass(en)},Cap,,0,0,0,,{text}")

out = P / "captions.ass"
out.write_text(header + "\n".join(events) + "\n", encoding="utf-8")
print(f"DONE captions.ass: {len(events)} one-word caption events")
