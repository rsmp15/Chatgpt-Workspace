import json, pathlib

V6 = pathlib.Path(__file__).parent
PROJ = V6.parent
vt = json.loads((PROJ / "voice-timeline.json").read_text(encoding="utf-8"))
D = float(vt["duration"])
lines = {l["key"]: l for l in vt["lines"]}

def L(k):
    return lines[k]["start"], lines[k]["end"]

# Coordinates of all 4 sets (matching build_v6_world.luau!)
OX, OZ, OY = 75.0, 0.0, 2.0      # Courier Office interior (open front +Z)
VX, VZ, VY = -80.0, 0.0, 2.0     # Gear Vault interior + Stairs (open front +Z)
BY, BZ = 24.0, -50.0             # High Open Belfry overlooking town
PARK = [0.0, -200.0, -200.0]

# Each shot carries exact 3D coordinates (x, y, z) for ALL 6 characters, poses, AND animated facial expressions!
shots = []
def add(t0, t1, p0, p1, l0, l1, fov0, fov1,
        kp, fp, op, bp, k1p, k2p,
        ky, fy, oy, by, k1y, k2y,
        ka, fa, oa, ba, k1a, k2a,
        fe, oe, be, k1e, k2e,
        clock, bright, mood, label, stair_orin=False, mina_enter=False):
    shots.append(dict(
        t0=round(t0,3), t1=round(t1,3),
        p0=p0, p1=p1, l0=l0, l1=l1, fov0=fov0, fov1=fov1,
        kp=kp, fp=fp, op=op, bp=bp, k1p=k1p, k2p=k2p,
        ky=ky, fy=fy, oy=oy, by=by, k1y=k1y, k2y=k2y,
        ka=ka, fa=fa, oa=oa, ba=ba, k1a=k1a, k2a=k2a,
        fe=fe, oe=oe, be=be, k1e=k1e, k2e=k2e,
        clock=clock, bright=bright, mood=mood, label=label,
        stair_orin=stair_orin, mina_enter=mina_enter,
    ))

def beat(key, n, fn):
    s, e = L(key)
    end = e + 0.50
    if key == "blank_hook": s = 0.0
    if key == "payoff_end": end = D
    step = (end - s) / n
    for i in range(n):
        fn(i, s + i * step, s + (i + 1) * step)

DAY = (14.3, 3.0, "day")
GLD = (16.8, 2.7, "gold")
DSK = (18.2, 2.5, "dusk")
NIT = (20.2, 2.3, "bluehour")
SUN = (7.2, 3.1, "sunrise")
INT = (13.0, 2.6, "interior")
VLT = (19.5, 2.4, "vault")

G = 2.20
# 0: blank_hook (3 cuts) — WIDE town square -> Hinged Calendar Flip BELOW FULL header -> Kite & Mina shocked!
beat("blank_hook", 3, lambda i,a,b: add(a, b,
    [[0.0, 11.4, 16.5], [0.0, 7.6, 3.6], [3.6, 6.4, 5.8]][i],
    [[0.8, 10.4, 13.5], [0.0, 7.2, 1.8], [2.4, 6.0, 4.4]][i],
    [[0.0, 6.5, -16.0], [0.0, 7.2, -14.5], [0.0, 5.4, -13.5]][i],
    [[0.0, 6.8, -18.0], [0.0, 7.4, -14.5], [-0.4, 5.6, -13.5]][i],
    [72, 62, 62][i], [68, 58, 58][i],
    [-3.4,G,-5.0], [2.6,G,-5.0], PARK, [-11.8,G,-8.2], [-6.0,G,-7.5], [5.0,G,-7.5],
    152, -155, 180, 100, 150, -150,
    ["point","look","shrug"][i], ["wave","point","shrug"][i], "idle", "worried", "look", "look",
    ["worried","shout","worried"][i], "neutral", "worried", "worried", "worried",
    *DAY, f"hook_{i}"))

# 1: street_signs (3 cuts) — FULL TODAY sign, 11:59 clock, sweeping square wide
beat("street_signs", 3, lambda i,a,b: add(a, b,
    [[5.2, 6.8, 2.8], [-5.2, 7.0, -3.4], [-4.8, 12.2, 17.5]][i],
    [[5.6, 6.6, 1.8], [-5.4, 7.2, -4.4], [4.6, 11.4, 15.8]][i],
    [[6.4, 5.8, -5.5], [-6.4, 6.6, -12.0], [0.0, 6.8, -18.0]][i],
    [[6.4, 5.9, -5.5], [-6.4, 6.8, -12.0], [0.0, 7.2, -20.0]][i],
    [58, 56, 74][i], [54, 52, 72][i],
    [-3.2,G,-5.0], [2.8,G,-5.0], PARK, [-11.8,G,-8.2], [-5.8,G,-7.2], [4.8,G,-7.2],
    145, -150, 180, 100, 155, -155,
    ["look","look","shrug"][i], ["point","look","wave"][i], "idle", "shrug", "look", "look",
    "neutral", "neutral", "worried", "neutral", "neutral",
    *DAY, f"signs_{i}"))

# 2: bakery_problem (3 cuts) — DEDICATED BAKER staring at empty flour sacks + empty bread shelf (100% unobstructed!)
beat("bakery_problem", 3, lambda i,a,b: add(a, b,
    [[-3.2, 7.6, 1.8], [-5.2, 5.8, -1.8], [-5.6, 5.8, -2.4]][i],
    [[-4.2, 7.0, 0.4], [-6.4, 5.4, -3.0], [-6.8, 5.4, -3.4]][i],
    [[-12.2, 4.8, -8.2], [-12.2, 4.6, -8.0], [-12.2, 4.8, -8.2]][i],
    [[-12.2, 4.8, -8.2], [-12.4, 4.6, -8.0], [-12.2, 4.8, -8.2]][i],
    [66, 56, 58][i], [62, 52, 54][i],
    [PARK if i==1 else [-7.6,G,-1.8]][0], [PARK if i==1 else [-5.8,G,-2.2]][0], PARK, [-11.8,G,-7.6], PARK, PARK,
    130, 120, 180, -135, 180, 180,
    ["look","look","shrug"][i], ["look","look","shrug"][i], "idle", ["shrug","look","shrug"][i], "idle", "idle",
    "worried", "neutral", "sad", "neutral", "neutral",
    *GLD, f"bakery_{i}"))

# 3: courier_office (3 cuts) — ENCLOSED 3-WALL COURIER OFFICE INTERIOR (X=+75)!
beat("courier_office", 3, lambda i,a,b: add(a, b,
    [[OX-2.5, OY+7.2, OZ+9.5], [OX+0.2, OY+7.4, OZ+1.8], [OX-3.8, OY+5.8, OZ+5.2]][i],
    [[OX-1.2, OY+6.8, OZ+7.8], [OX+0.4, OY+7.0, OZ+1.2], [OX-2.8, OY+5.5, OZ+4.2]][i],
    [[OX, OY+4.8, OZ-2.8], [OX, OY+3.6, OZ-2.2], [OX-0.8, OY+4.6, OZ-3.4]][i],
    [[OX, OY+5.0, OZ-3.0], [OX, OY+3.7, OZ-2.2], [OX-0.6, OY+4.8, OZ-3.6]][i],
    [64, 48, 56][i], [60, 44, 52][i],
    [OX-1.8,OY,OZ-4.2], PARK, PARK, PARK, PARK, PARK,
    165, 180, 180, 180, 180, 180,
    ["point","look","reach"][i], "idle", "idle", "idle", "idle", "idle",
    "neutral", "neutral", "neutral", "neutral", "neutral",
    *INT, f"office_{i}"))

# 4: mina_clue (3 cuts) — Mina PHYSICALLY BURSTS IN through the right OfficeDoor holding golden gear tooth!
beat("mina_clue", 3, lambda i,a,b: add(a, b,
    [[OX+1.0, OY+6.8, OZ+8.8], [OX+2.2, OY+6.2, OZ+5.4], [OX-0.8, OY+6.4, OZ+7.6]][i],
    [[OX+0.6, OY+6.4, OZ+7.2], [OX+1.6, OY+5.8, OZ+4.4], [OX-0.4, OY+6.0, OZ+6.2]][i],
    [[OX+4.2, OY+5.0, OZ-2.8], [OX+2.0, OY+4.8, OZ-2.2], [OX+0.2, OY+4.8, OZ-3.4]][i],
    [[OX+3.2, OY+5.0, OZ-2.8], [OX+1.8, OY+4.9, OZ-2.2], [OX+0.2, OY+4.9, OZ-3.5]][i],
    [64, 52, 60][i], [60, 48, 56][i],
    [OX-2.0,OY,OZ-3.8], [OX+4.8,OY,OZ-2.8], PARK, PARK, PARK, PARK,
    132, -135, 180, 180, 180, 180,
    ["look","reach","look"][i], ["run","reach","point"][i], "idle", "idle", "idle", "idle",
    ["shout","urgent","worried"][i], "neutral", "neutral", "neutral", "neutral",
    *INT, f"mina_{i}", mina_enter=(i==0)))

# 5: compare_compass (3 cuts) — Close insert inside Office: compass amber needle LOCKS onto golden tooth!
beat("compare_compass", 3, lambda i,a,b: add(a, b,
    [[OX-0.5, OY+7.0, OZ+1.8], [OX+3.4, OY+6.2, OZ+4.2], [OX-0.2, OY+6.8, OZ+7.5]][i],
    [[OX-0.2, OY+6.6, OZ+1.2], [OX+2.4, OY+5.8, OZ+3.4], [OX+0.0, OY+6.4, OZ+6.2]][i],
    [[OX+0.3, OY+3.6, OZ-2.2], [OX+0.2, OY+4.0, OZ-2.4], [OX+0.0, OY+4.8, OZ-3.4]][i],
    [[OX+0.4, OY+3.7, OZ-2.2], [OX+0.2, OY+4.2, OZ-2.4], [OX+0.0, OY+5.0, OZ-3.6]][i],
    [48, 56, 62][i], [44, 52, 58][i],
    [OX-1.8,OY,OZ-3.8], [OX+2.0,OY,OZ-3.6], PARK, PARK, PARK, PARK,
    145, -145, 180, 180, 180, 180,
    ["reach","click","cheer"][i], ["reach","point","cheer"][i], "idle", "idle", "idle", "idle",
    ["determined","determined","happy"][i], "neutral", "neutral", "neutral", "neutral",
    *INT, f"compare_{i}"))

# 6: clock_bridge (3 cuts) — WINNING ELEVATED ARCH VIEW (same clear plane as gust_catch!)
beat("clock_bridge", 3, lambda i,a,b: add(a, b,
    [[-1.5, 13.0, -17.5], [1.8, 12.8, -18.0], [4.0, 13.0, -18.5]][i],
    [[0.5, 12.4, -19.0], [2.4, 12.2, -19.5], [2.0, 12.4, -20.0]][i],
    [[0.0, 9.6, -32.0], [0.8, 9.8, -32.0], [1.2, 10.0, -32.0]][i],
    [[0.8, 9.8, -32.0], [1.6, 10.0, -32.0], [0.4, 10.2, -32.0]][i],
    [66, 62, 62][i], [62, 58, 58][i],
    [-4.5 + i*3.2, 8.8, -31.8], [-1.8 + i*3.2, 8.8, -32.2], PARK, PARK, PARK, PARK,
    90, 90, 180, 180, 180, 180,
    "run", "run", "idle", "idle", "idle", "idle",
    "urgent", "neutral", "neutral", "neutral", "neutral",
    *NIT, f"bridge_{i}"))

# 7: gust_catch (3 cuts) — CLEAR front-elevated view of Mina's satchel swinging over arch rail & Kite lunging!
beat("gust_catch", 3, lambda i,a,b: add(a, b,
    [[2.0, 12.6, -18.5], [4.8, 12.2, -20.5], [0.5, 12.8, -19.0]][i],
    [[3.0, 12.0, -20.0], [3.8, 11.8, -22.0], [1.5, 12.2, -20.5]][i],
    [[1.5, 10.2, -32.0], [2.2, 10.2, -32.0], [1.8, 10.4, -32.0]][i],
    [[2.0, 10.4, -32.0], [2.4, 10.4, -32.0], [2.0, 10.5, -32.0]][i],
    [60, 52, 58][i], [56, 48, 54][i],
    [-0.4, 8.8, -32.0], [2.4, 8.8, -32.0], PARK, PARK, PARK, PARK,
    105, -105, 180, 180, 180, 180,
    ["reach","pull","cheer"][i], ["wave","wave","shrug"][i], "idle", "idle", "idle", "idle",
    ["shout","worried","happy"][i], "neutral", "neutral", "neutral", "neutral",
    *NIT, f"gust_{i}"))

# 8: tower_door (3 cuts) — CLEAN cobblestone apron (ZERO grass!), heavy iron bar lifted!
beat("tower_door", 3, lambda i,a,b: add(a, b,
    [[0.0, 7.6, -38.5], [5.8, 6.2, -41.5], [-5.8, 6.2, -41.5]][i],
    [[0.0, 7.2, -40.5], [4.4, 5.8, -43.0], [-4.4, 5.8, -43.0]][i],
    [[0.0, 5.4, -49.2], [2.0, 4.8, -48.5], [-2.0, 4.8, -48.5]][i],
    [[0.0, 5.6, -49.2], [1.8, 5.0, -48.5], [-1.8, 5.0, -48.5]][i],
    [66, 56, 56][i], [62, 52, 52][i],
    [-2.0,G,-47.8], [2.0,G,-47.8], PARK, PARK, PARK, PARK,
    158, -158, 180, 180, 180, 180,
    ["push","pull","push"][i], ["pull","pull","look"][i], "idle", "idle", "idle", "idle",
    ["determined","determined","happy"][i], "neutral", "neutral", "neutral", "neutral",
    *NIT, f"door_{i}"))

# 9: gear_vault (3 cuts) — ENCLOSED INTERIOR GEAR VAULT (X=-80), 3 giant interlocking BrassGears!
beat("gear_vault", 3, lambda i,a,b: add(a, b,
    [[VX, VY+8.2, VZ+11.5], [VX-6.2, VY+7.4, VZ+8.5], [VX+4.8, VY+6.8, VZ+8.2]][i],
    [[VX, VY+8.8, VZ+9.5], [VX-4.8, VY+8.0, VZ+6.8], [VX+3.6, VY+7.4, VZ+6.5]][i],
    [[VX, VY+7.8, VZ-5.8], [VX-2.4, VY+7.2, VZ-5.8], [VX-2.4, VY+6.8, VZ-5.8]][i],
    [[VX, VY+8.4, VZ-5.8], [VX-2.4, VY+7.8, VZ-5.8], [VX-2.4, VY+7.4, VZ-5.8]][i],
    [68, 60, 56][i], [64, 56, 52][i],
    [VX-2.4,VY,VZ-1.5], [VX+1.8,VY,VZ-1.5], PARK, PARK, PARK, PARK,
    162, -162, 180, 180, 180, 180,
    ["look","point","reach"][i], ["look","look","point"][i], "idle", "idle", "idle", "idle",
    ["worried","determined","determined"][i], "neutral", "neutral", "neutral", "neutral",
    *VLT, f"vault_{i}"))

# 10: insert_tooth (3 cuts) — Golden tooth HOISTS & CLICKS into gear -> ALL 3 gears wake spinning!
beat("insert_tooth", 3, lambda i,a,b: add(a, b,
    [[VX+4.2, VY+6.4, VZ+7.8], [VX-3.8, VY+6.0, VZ+6.2], [VX, VY+8.6, VZ+11.2]][i],
    [[VX+2.8, VY+6.0, VZ+6.2], [VX-2.6, VY+5.8, VZ+5.0], [VX, VY+9.2, VZ+9.4]][i],
    [[VX-1.2, VY+6.2, VZ-5.2], [VX-2.4, VY+6.4, VZ-5.5], [VX, VY+8.2, VZ-5.8]][i],
    [[VX-1.4, VY+6.6, VZ-5.2], [VX-2.4, VY+6.8, VZ-5.5], [VX, VY+8.8, VZ-5.8]][i],
    [58, 50, 68][i], [54, 46, 64][i],
    [VX-2.2,VY,VZ-1.5], [VX+1.8,VY,VZ-1.5], PARK, PARK, PARK, PARK,
    160, -160, 180, 180, 180, 180,
    ["reach","click","cheer"][i], ["reach","cheer","cheer"][i], "idle", "idle", "idle", "idle",
    ["determined","happy","cheer"][i], "neutral", "neutral", "neutral", "neutral",
    *VLT, f"click_{i}"))

# 11: orin_stop (3 cuts) — CARETAKER ORIN FULL FRONT BODY + SHOUT FACE walking down stairs waving lantern!
beat("orin_stop", 3, lambda i,a,b: add(a, b,
    [[VX+7.5, VY+10.5, VZ+11.5], [VX+2.8, VY+8.6, VZ+12.5], [VX+4.6, VY+6.0, VZ+6.6]][i],
    [[VX+6.2, VY+9.4, VZ+9.6], [VX+2.2, VY+7.8, VZ+10.8], [VX+4.0, VY+5.6, VZ+5.2]][i],
    [[VX+8.4, VY+9.8, VZ-2.2], [VX+4.2, VY+6.8, VZ-2.0], [VX+4.2, VY+5.2, VZ-2.0]][i],
    [[VX+6.8, VY+8.2, VZ-2.2], [VX+3.5, VY+5.8, VZ-2.0], [VX+4.0, VY+5.0, VZ-2.0]][i],
    [64, 68, 54][i], [60, 64, 50][i],
    [VX-3.2,VY,VZ-1.2], [VX-0.5,VY,VZ-1.0], [VX+4.2,VY,VZ-2.2], PARK, PARK, PARK,
    142, 155, -168, 180, 180, 180,
    ["look","shrug","look"][i], ["look","wave","look"][i], ["walk","walk","wave"][i], "idle", "idle", "idle",
    ["worried","shout","worried"][i], ["shout","shout","shout"][i], "neutral", "neutral", "neutral",
    *VLT, f"orin_{i}", stair_orin=(i<2)))

# 12: belfry_climb (3 cuts) — HIGH OPEN BELFRY PLATFORM (Y=24, Z=-50) overlooking the glowing town + 11:59 clock!
beat("belfry_climb", 3, lambda i,a,b: add(a, b,
    [[0.0, BY+8.8, BZ+15.5], [7.8, BY+7.6, BZ+11.5], [-5.2, 6.8, -3.6]][i],
    [[0.0, BY+8.2, BZ+13.2], [6.2, BY+7.0, BZ+9.6], [-5.4, 7.0, -4.6]][i],
    [[0.0, BY+4.5, BZ], [0.0, 9.0, -24.0], [-6.4, 6.6, -12.0]][i],
    [[0.0, BY+5.0, BZ], [0.0, 8.0, -20.0], [-6.4, 6.8, -12.0]][i],
    [68, 66, 54][i], [64, 62, 50][i],
    [-2.8,BY,BZ+0.8], [0.0,BY,BZ+1.4], [2.8,BY,BZ+0.8], PARK, PARK, PARK,
    162, 178, -162, 180, 180, 180,
    ["look","look","look"][i], ["look","point","look"][i], ["look","look","shrug"][i], "idle", "idle", "idle",
    "worried", "worried", "neutral", "neutral", "neutral",
    *NIT, f"belfry_{i}"))

# 13: orin_truth (3 cuts) — Orin lowers lantern (SAD expressive face!), Mina listens, wide belfry blue-hour!
beat("orin_truth", 3, lambda i,a,b: add(a, b,
    [[6.4, BY+5.6, BZ+8.8], [-5.4, BY+5.6, BZ+8.6], [0.0, BY+7.6, BZ+12.8]][i],
    [[5.2, BY+5.2, BZ+7.4], [-4.2, BY+5.2, BZ+7.2], [0.0, BY+7.0, BZ+10.8]][i],
    [[2.8, BY+4.6, BZ+0.8], [0.0, BY+4.6, BZ+1.2], [0.0, BY+5.0, BZ+0.8]][i],
    [[2.8, BY+4.6, BZ+0.8], [0.0, BY+4.6, BZ+1.2], [0.0, BY+5.2, BZ+0.8]][i],
    [52, 52, 66][i], [48, 48, 62][i],
    [-2.8,BY,BZ+0.8], [0.0,BY,BZ+1.4], [2.8,BY,BZ+0.8], PARK, PARK, PARK,
    158, 172, -155, 180, 180, 180,
    ["look","look","look"][i], ["look","shrug","look"][i], ["shrug","look","shrug"][i], "idle", "idle", "idle",
    "worried", "sad", "neutral", "neutral", "neutral",
    *DSK, f"truth_{i}"))

# 14: look_at_city (3 cuts) — TRUE HIGH OVERLOOK from Belfry DOWN onto lantern-lit Town Square, Bakery & Kids!
beat("look_at_city", 3, lambda i,a,b: add(a, b,
    [[0.0, 26.5, -42.0], [-4.5, 8.2, 4.5], [0.0, 8.4, 9.2]][i],
    [[3.0, 24.0, -38.0], [-6.2, 7.6, 2.2], [0.0, 7.8, 6.8]][i],
    [[0.0, 4.8, -14.0], [-14.0, 5.2, -11.0], [0.0, 5.4, -14.0]][i],
    [[0.0, 5.2, -12.0], [-13.5, 5.0, -10.8], [0.0, 5.6, -14.0]][i],
    [72, 64, 66][i], [68, 60, 62][i],
    [-2.8,BY,BZ+0.8], [0.0,BY,BZ+1.4], [2.8,BY,BZ+0.8], [-11.8,G,-7.6], [-5.2,G,-7.0], [4.6,G,-7.0],
    165, 175, -165, 130, 150, -150,
    "look", "look", "look", "shrug", "look", "look",
    "sad", "sad", "sad", "sad", "sad",
    *NIT, f"city_{i}"))

# 15: choice_moment (3 cuts) — All 3 beside bell rope; Mina speaks boldly (determined face!)
beat("choice_moment", 3, lambda i,a,b: add(a, b,
    [[0.0, BY+7.2, BZ+12.2], [-4.8, BY+5.6, BZ+8.4], [5.0, BY+5.6, BZ+8.4]][i],
    [[0.0, BY+6.6, BZ+10.4], [-3.6, BY+5.2, BZ+7.0], [3.8, BY+5.2, BZ+7.0]][i],
    [[0.0, BY+5.2, BZ+0.8], [0.0, BY+4.6, BZ+1.2], [2.6, BY+4.6, BZ+0.8]][i],
    [[0.0, BY+5.4, BZ+0.8], [0.0, BY+4.8, BZ+1.2], [2.6, BY+4.8, BZ+0.8]][i],
    [66, 52, 52][i], [62, 48, 48][i],
    [-2.8,BY,BZ+0.8], [0.0,BY,BZ+1.4], [2.8,BY,BZ+0.8], PARK, PARK, PARK,
    158, 178, -158, 180, 180, 180,
    ["look","look","point"][i], ["point","cheer","reach"][i], ["shrug","look","reach"][i], "idle", "idle", "idle",
    ["determined","happy","determined"][i], ["worried","determined","happy"][i], "neutral", "neutral", "neutral",
    *DSK, f"choice_{i}"))

# 16: pull_rope (3 cuts) — ALL 3 yank BellRope together -> real BronzeBell swings high into night sky!
beat("pull_rope", 3, lambda i,a,b: add(a, b,
    [[0.0, BY+6.8, BZ+11.5], [7.2, BY+9.8, BZ+12.5], [-6.2, BY+7.0, BZ+11.0]][i],
    [[0.0, BY+6.4, BZ+9.8], [5.2, BY+10.6, BZ+10.5], [-4.6, BY+6.6, BZ+9.4]][i],
    [[0.0, BY+5.4, BZ], [0.0, BY+10.5, BZ-1.5], [0.0, BY+8.0, BZ-1.0]][i],
    [[0.0, BY+6.0, BZ], [0.0, BY+11.5, BZ-1.5], [0.0, BY+9.0, BZ-1.0]][i],
    [66, 62, 66][i], [62, 58, 62][i],
    [-2.2,BY,BZ+0.6], [0.0,BY,BZ+0.8], [2.2,BY,BZ+0.6], PARK, PARK, PARK,
    155, 178, -155, 180, 180, 180,
    "pull", "pull", "pull", "idle", "idle", "idle",
    "shout", "determined", "neutral", "neutral", "neutral",
    *GLD, f"pull_{i}"))

# 17: midnight_chime (3 cuts) — Clock snaps 11:59 -> 12:00! Sunrise floods Town Square! (chime_1 clears board!)
beat("midnight_chime", 3, lambda i,a,b: add(a, b,
    [[-5.2, 6.8, -3.4], [0.0, 16.5, 10.5], [-8.8, 9.8, 8.6]][i],
    [[-5.4, 7.0, -4.4], [0.0, 17.5, 13.0], [-6.2, 10.2, 6.2]][i],
    [[-6.4, 6.6, -12.0], [0.0, 22.0, -48.0], [0.0, 8.2, -18.0]][i],
    [[-6.4, 6.8, -12.0], [0.0, 26.0, -52.0], [0.0, 9.5, -22.0]][i],
    [56, 70, 70][i], [52, 72, 68][i],
    [-2.8,G,-5.0], [0.0,G,-5.0], [2.8,G,-5.0], [-11.8,G,-7.6], [-5.2,G,-7.2], [5.0,G,-7.2],
    162, 178, -162, 130, 160, -160,
    "cheer", "cheer", "cheer", "cheer", "cheer", "cheer",
    "cheer", "happy", "happy", "cheer", "cheer",
    *SUN, f"chime_{i}"))

# 18: tomorrow_plaza (3 cuts) — ChalkArt PICNIC! board + BOTH KIDS drawing/cheering + Baker happy!
beat("tomorrow_plaza", 3, lambda i,a,b: add(a, b,
    [[0.0, 8.2, 10.5], [4.6, 6.8, 5.8], [0.0, 11.2, 16.5]][i],
    [[-0.8, 7.6, 8.2], [3.2, 6.4, 4.4], [0.0, 11.8, 19.0]][i],
    [[0.0, 5.8, -13.5], [0.0, 5.2, -6.5], [0.0, 8.2, -22.0]][i],
    [[0.0, 6.0, -14.0], [0.0, 5.4, -6.5], [0.0, 9.2, -26.0]][i],
    [68, 62, 74][i], [64, 58, 72][i],
    [-3.2,G,-5.0], [0.0,G,-5.0], [3.2,G,-5.0], [-11.0,G,-6.8], [-3.8,G,-11.0], [3.8,G,-11.0],
    165, 178, -165, 135, 15, -15,
    ["wave","cheer","cheer"][i], ["cheer","wave","cheer"][i], ["cheer","cheer","wave"][i], "wave", "point", "point",
    "cheer", "happy", "happy", "happy", "happy",
    *SUN, f"plaza_{i}"))

# 19: payoff_end (3 cuts) — Orin lantern beside real BreadBasket + Baker & Kids + wide town pullback!
beat("payoff_end", 3, lambda i,a,b: add(a, b,
    [[2.4, 5.4, 1.0], [-4.2, 6.6, 5.0], [0.0, 9.8, 13.0]][i],
    [[1.4, 5.0, 0.0], [-2.6, 6.2, 4.0], [0.0, 12.6, 21.5]][i],
    [[0.2, 3.0, -4.6], [0.0, 5.2, -5.0], [0.0, 8.8, -24.0]][i],
    [[0.2, 3.2, -4.6], [0.0, 5.4, -5.0], [0.0, 11.2, -28.0]][i],
    [54, 64, 70][i], [50, 60, 74][i],
    [-3.0,G,-5.2], [0.0,G,-5.0], [3.0,G,-5.2], [-6.2,G,-6.2], [-5.2,G,-7.8], [5.2,G,-7.8],
    160, 178, -160, 140, 155, -155,
    ["cheer","wave","cheer"][i], ["wave","cheer","cheer"][i], ["shrug","cheer","wave"][i], "wave", "cheer", "cheer",
    "happy", "happy", "happy", "cheer", "cheer",
    *SUN, f"end_{i}"))

def v3(a): return f"Vector3.new({a[0]:.2f},{a[1]:.2f},{a[2]:.2f})"
rows = []
for s in shots:
    rows.append(
        f'\t{{ t0={s["t0"]}, t1={s["t1"]}, '
        f'p0={v3(s["p0"])}, p1={v3(s["p1"])}, l0={v3(s["l0"])}, l1={v3(s["l1"])}, '
        f'fov0={s["fov0"]}, fov1={s["fov1"]}, '
        f'kp={v3(s["kp"])}, fp={v3(s["fp"])}, op={v3(s["op"])}, bp={v3(s["bp"])}, k1p={v3(s["k1p"])}, k2p={v3(s["k2p"])}, '
        f'ky={s["ky"]}, fy={s["fy"]}, oy={s["oy"]}, by={s["by"]}, k1y={s["k1y"]}, k2y={s["k2y"]}, '
        f'ka="{s["ka"]}", fa="{s["fa"]}", oa="{s["oa"]}", ba="{s["ba"]}", k1a="{s["k1a"]}", k2a="{s["k2a"]}", '
        f'fe="{s["fe"]}", oe="{s["oe"]}", be="{s["be"]}", k1e="{s["k1e"]}", k2e="{s["k2e"]}", '
        f'clock={s["clock"]}, bright={s["bright"]}, mood="{s["mood"]}", label="{s["label"]}", '
        f'st={str(s["stair_orin"]).lower()}, me={str(s["mina_enter"]).lower()} }},'
    )

t_chime = lines["midnight_chime"]["start"]
t_picnic = lines["tomorrow_plaza"]["start"]
t_click = lines["insert_tooth"]["start"]
t_pull = lines["pull_rope"]["start"]
t_door = lines["tower_door"]["start"]
t_bridge0 = lines["clock_bridge"]["start"]
t_bridge1 = lines["gust_catch"]["end"] + 0.5
t_orin0 = lines["orin_stop"]["start"]
t_orin1 = lines["orin_stop"]["end"] + 0.5
t_mina0 = lines["mina_clue"]["start"]

luau = f"""--!strict
-- AUTO-GENERATED V6 Director ({len(shots)} shots, 4 clean sets, animated faces, stair walk, satchel catch!)
local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")

local W = Workspace:WaitForChild("V6World")
local B = W:WaitForChild("Buildings")
local D = W:WaitForChild("Dynamic")
local gu = Workspace:WaitForChild("GravityUmbrella")

local kite = gu:WaitForChild("LeadDummy") :: Model
local friend = gu:WaitForChild("Friend") :: Model
local orin = gu:WaitForChild("CaretakerOrin") :: Model
local baker = gu:WaitForChild("TownBaker") :: Model
local kid1 = gu:WaitForChild("Kid1") :: Model
local kid2 = gu:WaitForChild("Kid2") :: Model

local sparrow = D:FindFirstChild("RealSparrow") :: Model?
local calBoard = D:FindFirstChild("BlankCalendarBoard")
local calBoardPart = calBoard and calBoard:FindFirstChild("Board")
local chalkGui = calBoardPart and calBoardPart:FindFirstChild("ChalkArt") :: SurfaceGui?
local flipPage = D:FindFirstChild("CalendarFlipPage") :: BasePart?
local clockSign = D:FindFirstChild("ClockDialSign")
local g1 = D:FindFirstChild("MainBrassGear") :: Model?
local g2 = D:FindFirstChild("SideBrassGear") :: Model?
local g3 = D:FindFirstChild("ThirdBrassGear") :: Model?
local bell = D:FindFirstChild("RealBronzeBell") :: Model?
local ironBar = D:FindFirstChild("TowerIronBar") :: BasePart?
local compass = D:FindFirstChild("BrassCompass")
local needle = compass and compass:FindFirstChild("Needle") :: BasePart?
local tooth = D:FindFirstChild("GoldenGearTooth") :: Model?
local lantern = D:FindFirstChild("OrinLantern") :: BasePart?
local satchel = D:FindFirstChild("MinaSatchel") :: BasePart?

local flyingPages = {{}}
for i = 1, 6 do
	local pg = D:FindFirstChild("FlyingPage_" .. tostring(i)) :: BasePart?
	if pg then table.insert(flyingPages, pg) end
end

local function cacheRest(rig: Model)
	local m = {{}}
	for _, x in ipairs(rig:GetDescendants()) do
		if x:IsA("Motor6D") then m[x.Name] = {{ m = x, c0 = x.C0 }} end
	end
	local cf, sz = rig:GetBoundingBox()
	return {{ m = m, off = rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2) }}
end

if not _G.E08V6_REST then
	_G.E08V6_REST = {{
		k = cacheRest(kite), f = cacheRest(friend), o = cacheRest(orin),
		b = cacheRest(baker), k1 = cacheRest(kid1), k2 = cacheRest(kid2),
		g1Base = g1 and g1:GetPivot() or CFrame.new(),
		g2Base = g2 and g2:GetPivot() or CFrame.new(),
		g3Base = g3 and g3:GetPivot() or CFrame.new(),
		bellBase = bell and bell:GetPivot() or CFrame.new(),
		ironBase = ironBar and ironBar.CFrame or CFrame.new(),
		needleBase = needle and needle.CFrame or CFrame.new(),
		calFlipTopY = 2.20 + 8.55,
	}}
end
local R = _G.E08V6_REST

-- Animated zero-upload SurfaceGui expressions (ONLY on Mina/Orin/Baker/Kids — Kite's baked face untouched!)
local function setFace(rig: Model, expr: string)
	local head = rig:FindFirstChild("Head")
	local card = head and head:FindFirstChild("V6FaceCard")
	local gui = card and card:FindFirstChild("FaceGui")
	if not gui then return end
	local el = gui:FindFirstChild("EyeL") :: Frame?
	local er = gui:FindFirstChild("EyeR") :: Frame?
	local bl = gui:FindFirstChild("BrowL") :: Frame?
	local br = gui:FindFirstChild("BrowR") :: Frame?
	local mo = gui:FindFirstChild("Mouth") :: Frame?
	if not (el and er and bl and br and mo) then return end

	if expr == "shout" or expr == "urgent" then
		el.Size = UDim2.new(0.16,0,0.24,0); er.Size = UDim2.new(0.16,0,0.24,0)
		bl.Position = UDim2.new(0.18,0,0.14,0); bl.Rotation = -14
		br.Position = UDim2.new(0.56,0,0.14,0); br.Rotation = 14
		mo.Position = UDim2.new(0.36,0,0.66,0); mo.Size = UDim2.new(0.28,0,0.22,0)
	elseif expr == "sad" then
		el.Size = UDim2.new(0.14,0,0.12,0); er.Size = UDim2.new(0.14,0,0.12,0)
		bl.Position = UDim2.new(0.18,0,0.26,0); bl.Rotation = -20
		br.Position = UDim2.new(0.56,0,0.26,0); br.Rotation = 20
		mo.Position = UDim2.new(0.34,0,0.74,0); mo.Size = UDim2.new(0.32,0,0.06,0)
	elseif expr == "worried" then
		el.Size = UDim2.new(0.15,0,0.19,0); er.Size = UDim2.new(0.15,0,0.19,0)
		bl.Position = UDim2.new(0.18,0,0.20,0); bl.Rotation = -16
		br.Position = UDim2.new(0.56,0,0.20,0); br.Rotation = 16
		mo.Position = UDim2.new(0.38,0,0.70,0); mo.Size = UDim2.new(0.24,0,0.12,0)
	elseif expr == "determined" then
		el.Size = UDim2.new(0.14,0,0.16,0); er.Size = UDim2.new(0.14,0,0.16,0)
		bl.Position = UDim2.new(0.18,0,0.24,0); bl.Rotation = 16
		br.Position = UDim2.new(0.56,0,0.24,0); br.Rotation = -16
		mo.Position = UDim2.new(0.32,0,0.70,0); mo.Size = UDim2.new(0.36,0,0.07,0)
	elseif expr == "happy" or expr == "cheer" then
		el.Size = UDim2.new(0.15,0,0.17,0); er.Size = UDim2.new(0.15,0,0.17,0)
		bl.Position = UDim2.new(0.18,0,0.16,0); bl.Rotation = -6
		br.Position = UDim2.new(0.56,0,0.16,0); br.Rotation = 6
		mo.Position = UDim2.new(0.26,0,0.65,0); mo.Size = UDim2.new(0.48,0,0.15,0)
	else
		el.Size = UDim2.new(0.14,0,0.18,0); er.Size = UDim2.new(0.14,0,0.18,0)
		bl.Position = UDim2.new(0.18,0,0.22,0); bl.Rotation = 0
		br.Position = UDim2.new(0.56,0,0.22,0); br.Rotation = 0
		mo.Position = UDim2.new(0.34,0,0.70,0); mo.Size = UDim2.new(0.32,0,0.07,0)
	end
end

local function applyPose(entry: any, action: string, t: number, phase: number)
	local motors = entry.m
	for _, e in pairs(motors) do
		if e.m and e.m.Parent then e.m.C0 = e.c0; e.m.Transform = CFrame.identity end
	end
	local isR6 = motors["Right Shoulder"] ~= nil
	local rs = motors["Right Shoulder"] or motors["RightShoulder"]
	local ls = motors["Left Shoulder"] or motors["LeftShoulder"]
	local rh = motors["Right Hip"] or motors["RightHip"]
	local lh = motors["Left Hip"] or motors["LeftHip"]
	local neck = motors["Neck"]
	local br = math.sin(t * 3.1 + phase) * 0.08
	if neck then neck.m.C0 = neck.c0 * CFrame.Angles(br * 0.5, math.sin(t * 2.0 + phase) * 0.14, 0) end

	local function armR(a: number, fl: number)
		if not rs then return end
		rs.m.C0 = rs.c0 * (isR6 and CFrame.Angles(0, 0, a) or CFrame.Angles(a * 0.72, 0, -fl))
	end
	local function armL(a: number, fl: number)
		if not ls then return end
		ls.m.C0 = ls.c0 * (isR6 and CFrame.Angles(0, 0, -a) or CFrame.Angles(a * 0.72, 0, fl))
	end
	local fl = 0.36
	if action == "wave" then armR(2.25 + math.sin(t*7.5+phase)*0.38, fl+0.28); armL(0.18+br, fl)
	elseif action == "point" then armR(1.48 + math.sin(t*3.8+phase)*0.14, fl); armL(0.22+br, fl)
	elseif action == "shrug" then armR(0.95+br*1.3, fl+0.42); armL(0.95+br*1.3, fl+0.42)
	elseif action == "reach" then armR(1.62+math.sin(t*4.2+phase)*0.2, fl+0.1); armL(1.25+math.sin(t*4.2+phase)*0.16, fl+0.1)
	elseif action == "click" then local s=math.sin(t*9)*0.22; armR(1.8+s, fl); armL(1.45-s*0.5, fl)
	elseif action == "push" then local s=math.sin(t*6.5+phase)*0.22; armR(1.55+s, fl); armL(1.55+s, fl)
	elseif action == "pull" then local s=math.sin(t*8+phase)*0.38; armR(2.15+s, fl+0.12); armL(2.15+s, fl+0.12)
	elseif action == "cheer" then local s=math.sin(t*7.8+phase)*0.26; armR(2.62+s, fl+0.3); armL(2.62-s, fl+0.3)
	elseif action == "walk" or action == "run" then
		local sw = math.sin(t * ((action=="run") and 12 or 8.2) + phase) * ((action=="run") and 0.72 or 0.5)
		armR(-sw*0.7, fl); armL(sw*0.7, fl)
		if rh then rh.m.C0 = rh.c0 * (isR6 and CFrame.Angles(0,0,sw) or CFrame.Angles(sw,0,0)) end
		if lh then lh.m.C0 = lh.c0 * (isR6 and CFrame.Angles(0,0,-sw) or CFrame.Angles(-sw,0,0)) end
	else
		armR(0.16+br, fl); armL(0.16+br, fl)
	end
end

local function ease(u: number): number u=math.clamp(u,0,1); return u*u*(3-2*u) end
local function dirAngles(d: Vector3): (number,number)
	local m=d.Magnitude; if m<1e-4 then return 0,0 end
	return math.atan2(-d.X,-d.Z), math.asin(math.clamp(d.Y/m,-1,1))
end
local function blendDir(d1: Vector3, d2: Vector3, u: number): Vector3
	local y1,p1=dirAngles(d1); local y2,p2=dirAngles(d2)
	local dy=((y2-y1+math.pi)%(2*math.pi))-math.pi
	local yaw=y1+dy*u; local pit=p1+(p2-p1)*u
	return Vector3.new(-math.sin(yaw)*math.cos(pit), math.sin(pit), -math.cos(yaw)*math.cos(pit))
end

local MOODS = {{
	day = {{ Color3.fromRGB(142,148,162), Color3.fromRGB(164,172,186) }},
	gold = {{ Color3.fromRGB(178,150,118), Color3.fromRGB(198,168,132) }},
	dusk = {{ Color3.fromRGB(146,132,138), Color3.fromRGB(160,142,146) }},
	bluehour = {{ Color3.fromRGB(122,140,176), Color3.fromRGB(140,158,194) }},
	sunrise = {{ Color3.fromRGB(204,176,136), Color3.fromRGB(224,196,154) }},
	interior = {{ Color3.fromRGB(186,168,144), Color3.fromRGB(198,180,156) }},
	vault = {{ Color3.fromRGB(132,138,158), Color3.fromRGB(148,154,176) }},
}}

local SHOTS = {{
{chr(10).join(rows)}
}}

local function getShot(t: number)
	t = math.clamp(t, 0, {D:.3f})
	for _, s in ipairs(SHOTS) do if t >= s.t0 and t <= s.t1 then return s end end
	return SHOTS[#SHOTS]
end

local function setSign(m: Instance?, main: string, sub: string?, mc: Color3?)
	if not m then return end
	local b = m:FindFirstChild("Board"); local gui = b and b:FindFirstChild("FaceGui")
	if not gui then return end
	local ml = gui:FindFirstChild("MainText") :: TextLabel?
	if ml then ml.Text = main; if mc then ml.TextColor3 = mc end end
	local sl = gui:FindFirstChild("SubText") :: TextLabel?
	if sl and sub then sl.Text = sub end
end

local function placeRig(rig: Model, entry: any, p: Vector3, yaw: number, act: string, t: number, ph: number)
	local bounce = (act=="run" or act=="cheer") and math.abs(math.sin(t*9+ph))*0.20 or math.sin(t*3+ph)*0.03
	rig:PivotTo(CFrame.new(p.X, p.Y + entry.off + bounce, p.Z) * CFrame.Angles(0, math.rad(yaw), 0))
	applyPose(entry, act, t, ph)
end

local function frame(t: number)
	local s = getShot(t)
	local u = ease((t - s.t0) / math.max(0.01, s.t1 - s.t0))

	Lighting.ClockTime = s.clock; Lighting.Brightness = s.bright
	local mc = MOODS[s.mood] or MOODS.day
	Lighting.Ambient = mc[1]; Lighting.OutdoorAmbient = mc[2]

	-- Mina bursts physically through the Office right door!
	local fp = s.fp
	if s.me then
		local mu = ease((t - s.t0) / math.max(0.01, s.t1 - s.t0))
		fp = Vector3.new({OX+10.2:.1f} - mu * 6.0, {OY:.1f}, {OZ-2.8:.1f})
	end

	-- Caretaker Orin PHYSICALLY walks step-by-step down the Stone Stairs!
	local op = s.op
	if s.st then
		local su = math.clamp((t - {t_orin0:.2f}) / math.max(0.01, ({t_orin1:.2f} - {t_orin0:.2f}) * 0.72), 0, 1)
		op = Vector3.new({VX+10.2:.1f} - su * 6.2, {VY+9.6:.1f} * (1 - su) + {VY:.1f}, {VZ-2.2:.1f})
	end

	placeRig(kite, R.k, s.kp, s.ky, s.ka, t, 0.0)
	placeRig(friend, R.f, fp, s.fy, s.fa, t, 1.3); setFace(friend, s.fe)
	placeRig(orin, R.o, op, s.oy, s.oa, t, 2.5); setFace(orin, s.oe)
	placeRig(baker, R.b, s.bp, s.by, s.ba, t, 0.7); setFace(baker, s.be)
	placeRig(kid1, R.k1, s.k1p, s.k1y, s.k1a, t, 1.9); setFace(kid1, s.k1e)
	placeRig(kid2, R.k2, s.k2p, s.k2y, s.k2a, t, 3.1); setFace(kid2, s.k2e)

	-- CalendarFlipPage strictly BELOW red TOMORROW header!
	if flipPage then
		if t >= 0.8 and t <= 4.6 then
			local fu = math.clamp((t - 1.2) / 1.9, 0, 1)
			local ang = math.rad(-145 + fu * 145)
			flipPage.CFrame = CFrame.new(0, R.calFlipTopY, -14.18) * CFrame.Angles(ang, 0, 0) * CFrame.new(0, -2.4, 0)
		elseif t >= {t_picnic:.2f} then
			flipPage.CFrame = CFrame.new(0, -140, 0)
		else
			flipPage.CFrame = CFrame.new(0, R.calFlipTopY - 2.4, -14.18)
		end
	end
	if chalkGui then chalkGui.Enabled = (t >= {t_picnic:.2f}) end
	if t >= {t_picnic:.2f} then
		setSign(calBoard, " ", "TOMORROW:  OPEN!", Color3.fromRGB(36, 128, 62))
	else
		setSign(calBoard, " ", "TOMORROW:  ______", Color3.fromRGB(40, 40, 40))
	end

	-- Clock snaps 11:59 -> 12:00!
	if t >= {t_chime:.2f} then
		setSign(clockSign, "12:00", "MIDNIGHT!", Color3.fromRGB(255, 234, 96))
	else
		setSign(clockSign, "11:59", "TOWN CLOCK", Color3.fromRGB(255, 200, 74))
	end

	-- Spinning brass compass needle inside Courier Office!
	if needle then
		local sp = (t < 28.0) and (t * 4.8) or math.sin(t * 2.0) * 0.08
		needle.CFrame = R.needleBase * CFrame.Angles(0, sp, 0)
	end

	-- Golden gear tooth in Office then clicks into Main Gear inside Vault!
	if tooth then
		if t >= {t_mina0:.2f} and t < 33.0 then
			tooth:PivotTo(CFrame.new({OX+1.8:.1f}, {OY+3.7:.1f} + math.sin(t*3)*0.12, {OZ-2.2:.1f}) * CFrame.Angles(0, t*2.0, 0))
		elseif t >= 52.0 and t < 59.0 then
			local cu = math.clamp((t - 54.0) / 1.8, 0, 1)
			tooth:PivotTo(CFrame.new({VX-1.2:.1f} - cu*1.2, {VY+5.8:.1f} + cu*0.8, {VZ-5.4:.1f}) * CFrame.Angles(0, t*2.0*(1-cu), 0))
		else
			tooth:PivotTo(CFrame.new(0, -140, 0))
		end
	end

	-- Mina's satchel swings over bridge rail during gust_catch (visible at Z=-30.5, Y=11.0)!
	if satchel then
		if t >= 37.8 and t <= 43.2 then
			local gu2 = math.sin((t - 37.8) * 3.8) * 1.4
			satchel.CFrame = CFrame.new(1.2 + gu2 * 0.8, 10.8 + math.abs(gu2)*0.4, -30.5) * CFrame.Angles(0, 0, gu2 * 0.65)
		else
			satchel.CFrame = CFrame.new(0, -140, 0)
		end
	end

	-- 6 Flying Blank Calendar Pages across StoneBridge (X=-9..+9, Z=-28..-34, clear of camera!)
	for i, pg in ipairs(flyingPages) do
		if t >= {t_bridge0:.2f} - 0.4 and t <= {t_bridge1:.2f} then
			local dt = t - {t_bridge0:.2f}
			local x = -9.0 + ((dt * 6.5 + i * 3.1) % 18.0)
			local y = 10.5 + (i % 3) * 1.2 + math.cos(dt * 4.0 + i) * 0.6
			local z = -30.0 - (i % 3) * 1.4
			pg.CFrame = CFrame.new(x, y, z) * CFrame.Angles(dt*3+i, dt*2, dt*4)
		else
			pg.CFrame = CFrame.new(0, -140, 0)
		end
	end

	-- Iron bar lifts on tower_door
	if ironBar then
		local lift = (t > {t_door:.2f} + 2.4) and math.min(4.0, (t - ({t_door:.2f}+2.4)) * 1.5) or 0
		ironBar.CFrame = R.ironBase * CFrame.new(0, lift, 0)
	end

	-- All 3 giant interlocking BrassGears inside Vault wake spinning after insert_tooth!
	local gs = (t >= {t_click:.2f} + 1.8) and ((t - {t_click:.2f}) * 0.95) or 0
	if g1 then g1:PivotTo(R.g1Base * CFrame.Angles(0, 0, gs)) end
	if g2 then g2:PivotTo(R.g2Base * CFrame.Angles(0, 0, -gs * 1.35)) end
	if g3 then g3:PivotTo(R.g3Base * CFrame.Angles(0, 0, gs * 1.15)) end

	-- Real BronzeBell swings inside High Belfry!
	if bell then
		local sw = (t >= {t_pull:.2f} and t <= {t_chime:.2f} + 6.0) and math.sin((t - {t_pull:.2f}) * 4.8) * 0.52 or 0
		bell:PivotTo(R.bellBase * CFrame.Angles(sw, 0, 0))
	end

	-- Orin's lantern follows Orin (and sets down neatly beside BreadBasket at finale!)
	if lantern then
		if t >= 105.2 then
			lantern.CFrame = CFrame.new(1.3, 2.20 + 0.5, -4.6)
		elseif op.Y > -50 then
			lantern.CFrame = CFrame.new(op.X + 1.35, op.Y + 4.4 + math.sin(t * 4.0) * 0.14, op.Z + 0.5)
		else
			lantern.CFrame = CFrame.new(0, -140, 0)
		end
	end

	if sparrow then
		local bx = math.sin(t * 0.48) * 9.5 + 1.2
		local by = 16.5 + math.cos(t * 0.95) * 1.2
		local bz = -16.5 + math.cos(t * 0.36) * 5.0
		local byaw = math.atan2(math.cos(t * 0.48) * 9.5, -math.sin(t * 0.36) * 5.0)
		sparrow:PivotTo(CFrame.new(bx, by, bz) * CFrame.Angles(0, byaw, math.sin(t * 1.3) * 0.12))
	end

	local pos = s.p0:Lerp(s.p1, u)
	local d0 = (s.l0 - s.p0); local d1 = (s.l1 - s.p1)
	local dir = blendDir(d0, d1, u)
	local look = pos + dir * ((d0.Magnitude + d1.Magnitude) * 0.5)
	local fov = s.fov0 + (s.fov1 - s.fov0) * u

	local cam = Workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Scriptable
	cam.FieldOfView = fov
	cam.CFrame = CFrame.lookAt(pos, look)
	return s.label, pos, look
end

-- STRICT PRE-RENDER OCCLUSION & CLEARANCE AUDITOR across ALL 60 shots (180 sample frames!)
local function auditAll()
	local hs = game:GetService("HttpService")
	local rp = RaycastParams.new()
	rp.FilterType = Enum.RaycastFilterType.Include
	rp.FilterDescendantsInstances = {{ B, calBoard }}
	local fails = {{}}
	for _, s in ipairs(SHOTS) do
		for _, frac in ipairs({{ 0.05, 0.5, 0.95 }}) do
			local t = s.t0 + (s.t1 - s.t0) * frac
			local lbl, pos, look = frame(t)
			local delta = look - pos
			local r = Workspace:Raycast(pos, delta * 0.72, rp)
			if r and r.Distance < delta.Magnitude * 0.60 then
				-- Ignore interior floors/back walls behind subjects or bridge surface under feet
				local nm = r.Instance.Name
				if nm ~= "OfficeBackWall" and nm ~= "VaultBackWall" and nm ~= "OfficeFloor" and nm ~= "VaultFloor" and nm ~= "BelfryDeck" then
					table.insert(fails, {{ shot = lbl, t = math.floor(t*10)/10, hit = nm, dist = math.floor(r.Distance*10)/10, full = math.floor(delta.Magnitude*10)/10 }})
				end
			end
		end
	end
	Workspace.CurrentCamera.CameraType = Enum.CameraType.Fixed
	return hs:JSONEncode({{ shots = #SHOTS, failCount = #fails, fails = fails }})
end

_G.E08V6 = {{ frame = frame, auditAll = auditAll, count = #SHOTS, dur = {D:.3f} }}
return "LOADED_V6:" .. tostring(#SHOTS)
"""

(V6 / "frame_v6.luau").write_text(luau, encoding="utf-8")
print(f"Generated frame_v6.luau: {len(shots)} shots covering 0..{D:.2f}s (median {(D/len(shots)):.2f}s/shot)")
