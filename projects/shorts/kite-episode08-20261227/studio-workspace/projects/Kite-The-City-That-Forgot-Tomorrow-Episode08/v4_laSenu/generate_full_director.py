import json, pathlib

V4 = pathlib.Path(__file__).parent
PROJ = V4.parent
vt = json.loads((PROJ / "voice-timeline.json").read_text(encoding="utf-8"))
D = float(vt["duration"])
lines = {l["key"]: l for l in vt["lines"]}

def L(k):
    return lines[k]["start"], lines[k]["end"]

# 60 dynamic camera cuts (~1.85s median shot length!) synced to ALL 20 narration beats!
# Every single cut shows the exact narrated asset + 100% continuous character motion!
shots = []
def add(t0, t1, p0, p1, l0, l1, fov0, fov1, kp, fp, op, ky, fy, oy, ka, fa, oa, clock, bright, mood, label):
    shots.append(dict(
        t0=round(t0,3), t1=round(t1,3),
        p0=p0, p1=p1, l0=l0, l1=l1, fov0=fov0, fov1=fov1,
        kp=kp, fp=fp, op=op, ky=ky, fy=fy, oy=oy,
        ka=ka, fa=fa, oa=oa, clock=clock, bright=bright, mood=mood, label=label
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

K_OFF = [99, -99]
def park_orin(): return [0, -140]

# 0: blank_hook (3 cuts!) — wide establishing, tighter push, low hero angle w/ Blank Calendar + ClockTower + Sparrow
beat("blank_hook", 3, lambda i,a,b: add(a, b,
    [[0.0, 7.2, 7.8], [-2.2, 5.8, 4.6], [2.4, 5.4, 4.8]][i],
    [[-0.6, 6.8, 5.8], [-1.0, 5.4, 3.6], [1.4, 5.8, 6.2]][i],
    [[0.0, 4.6, -12.0], [0.0, 4.4, -12.0], [-0.4, 5.2, -13.0]][i],
    [[0.0, 4.6, -12.0], [0.2, 4.6, -12.5], [0.0, 5.6, -13.5]][i],
    [64, 56, 58][i], [60, 52, 62][i],
    [-2.1, -5.0], [2.1, -5.0], park_orin(),
    165, -165, 180,
    ["wave", "shrug", "point"][i], ["look", "point", "look"][i], "idle",
    *DAY, f"hook_{i}"))

# 1: street_signs (3 cuts!) — TODAY sign insert, 11:59 clock insert, wide square pull-back
beat("street_signs", 3, lambda i,a,b: add(a, b,
    [[4.6, 6.2, 2.8], [-4.4, 6.4, -3.5], [0.0, 8.6, 12.2]][i],
    [[4.8, 6.0, 1.4], [-4.8, 6.6, -4.8], [0.0, 9.2, 14.2]][i],
    [[6.2, 5.4, -5.5], [-6.2, 6.2, -12.0], [0.0, 7.8, -22.0]][i],
    [[6.2, 5.6, -5.5], [-6.2, 6.4, -12.0], [0.0, 8.8, -24.0]][i],
    [54, 54, 66][i], [50, 50, 68][i],
    [-1.8, -5.0], [2.2, -5.0], park_orin(),
    140, -145, 180,
    ["point", "look", "shrug"][i], ["look", "point", "look"][i], "idle",
    *DAY, f"signs_{i}"))

# 2: bakery_problem (3 cuts!) — approach, FlourSack insert, Kite & Mina shrug reaction
beat("bakery_problem", 3, lambda i,a,b: add(a, b,
    [[-3.0, 6.8, 1.5], [-8.2, 4.0, -4.8], [-4.6, 5.8, -1.2]][i],
    [[-4.2, 6.4, 0.2], [-9.4, 3.6, -5.8], [-5.4, 5.4, -2.0]][i],
    [[-12.5, 5.0, -11.0], [-13.0, 2.1, -9.6], [-11.4, 4.8, -10.5]][i],
    [[-12.2, 4.8, -10.8], [-13.2, 2.0, -9.7], [-11.0, 4.6, -10.2]][i],
    [62, 52, 58][i], [60, 48, 54][i],
    [-10.6, -8.4], [-8.6, -10.6], park_orin(),
    138, 122, 180,
    ["walk", "point", "shrug"][i], ["walk", "look", "shrug"][i], "idle",
    *GLD, f"bakery_{i}"))

# 3: courier_office (3 cuts!) — CourierDesk wide, BrassCompass top-down insert, Kite reaction
beat("courier_office", 3, lambda i,a,b: add(a, b,
    [[14.2, 8.2, -3.2], [18.8, 8.4, -7.8], [15.2, 7.6, -4.4]][i],
    [[15.0, 7.8, -4.2], [18.9, 8.0, -8.4], [16.0, 7.2, -5.2]][i],
    [[19.0, 5.4, -10.0], [19.0, 5.4, -10.0], [18.8, 5.6, -10.4]][i],
    [[19.0, 5.5, -10.0], [19.0, 5.5, -10.0], [19.0, 5.7, -10.6]][i],
    [60, 48, 56][i], [58, 44, 52][i],
    [17.6, -12.6], [22.2, -12.2], park_orin(),
    28, -32, 180,
    ["point", "look", "reach"][i], ["look", "look", "look"][i], "idle",
    *GLD, f"office_{i}"))

# 4: mina_clue (3 cuts!) — Mina bursts in, GoldenGearTooth clear above desk, two-shot shock
beat("mina_clue", 3, lambda i,a,b: add(a, b,
    [[24.5, 7.8, -3.8], [22.8, 7.8, -5.6], [19.0, 8.0, -2.8]][i],
    [[23.2, 7.4, -4.8], [22.0, 7.4, -6.4], [19.0, 7.6, -3.8]][i],
    [[20.8, 5.6, -10.6], [21.0, 5.6, -9.8], [19.4, 5.8, -11.2]][i],
    [[20.4, 5.7, -10.8], [21.0, 5.7, -9.8], [19.4, 5.9, -11.4]][i],
    [58, 50, 60][i], [54, 46, 56][i],
    [17.4, -12.0], [21.2, -11.6], park_orin(),
    160, -150, 180,
    ["look", "reach", "wave"][i], ["run", "reach", "point"][i], "idle",
    *GLD, f"mina_{i}"))

# 5: compare_compass (3 cuts!) — OTS Kite->compass, tight tooth+compass above desk, wide two-shot lock
beat("compare_compass", 3, lambda i,a,b: add(a, b,
    [[16.0, 7.8, -5.2], [19.2, 8.0, -7.0], [19.0, 7.8, -2.6]][i],
    [[16.8, 7.4, -6.0], [19.4, 7.6, -7.6], [19.0, 7.4, -3.6]][i],
    [[19.0, 5.4, -10.0], [19.4, 5.4, -9.9], [19.2, 5.6, -10.6]][i],
    [[19.0, 5.5, -10.0], [19.4, 5.5, -9.9], [19.2, 5.7, -10.8]][i],
    [54, 46, 58][i], [50, 42, 54][i],
    [17.6, -11.6], [21.0, -11.6], park_orin(),
    155, -150, 180,
    ["reach", "click", "cheer"][i], ["reach", "look", "cheer"][i], "idle",
    *DSK, f"compare_{i}"))

# 6: clock_bridge (3 cuts!) — wide real StoneBridge, low heroic tracking, OTS chasing ClockTower
beat("clock_bridge", 3, lambda i,a,b: add(a, b,
    [[-12.0, 9.5, -14.0], [10.0, 8.2, -18.0], [0.0, 9.2, -14.0]][i],
    [[-8.0, 8.8, -18.0], [6.5, 7.6, -22.0], [0.0, 8.6, -18.5]][i],
    [[0.0, 6.8, -28.0], [0.0, 6.2, -28.0], [0.0, 12.0, -48.0]][i],
    [[0.0, 7.2, -30.0], [0.0, 6.6, -30.0], [0.0, 14.0, -52.0]][i],
    [64, 60, 62][i], [62, 56, 60][i],
    [-2.0, -21.0 - i*3.5], [2.0, -21.0 - i*3.5], park_orin(),
    0, 0, 180,
    "run", "run", "idle",
    *NIT, f"bridge_{i}"))

# 7: gust_catch (3 cuts!) — side action wide, lunge catch close-up, relief reaction
beat("gust_catch", 3, lambda i,a,b: add(a, b,
    [[-8.2, 6.6, -24.0], [6.8, 5.4, -24.5], [0.0, 6.2, -20.5]][i],
    [[-6.4, 6.2, -25.8], [4.8, 5.2, -25.8], [0.0, 5.8, -22.0]][i],
    [[0.0, 5.2, -30.0], [0.0, 5.0, -30.0], [0.0, 5.2, -30.0]][i],
    [[0.0, 5.4, -30.0], [0.0, 5.2, -30.0], [0.0, 5.4, -30.0]][i],
    [58, 50, 56][i], [54, 46, 52][i],
    [-1.4, -29.5], [1.6, -29.5], park_orin(),
    115, -115, 180,
    ["reach", "pull", "cheer"][i], ["wave", "wave", "shrug"][i], "idle",
    *NIT, f"gust_{i}"))

# 8: tower_door (3 cuts!) — front doorway + iron bar (clear of bridge!), Kite shoulder push, Mina pull side
beat("tower_door", 3, lambda i,a,b: add(a, b,
    [[0.0, 7.2, -33.5], [-4.8, 6.4, -35.0], [4.8, 6.4, -35.0]][i],
    [[0.0, 6.8, -35.0], [-3.6, 6.0, -36.5], [3.6, 6.0, -36.5]][i],
    [[0.0, 6.4, -44.2], [-1.8, 5.4, -43.5], [1.8, 5.4, -43.5]][i],
    [[0.0, 6.6, -44.2], [-1.6, 5.6, -43.5], [1.6, 5.6, -43.5]][i],
    [60, 54, 54][i], [56, 50, 50][i],
    [-2.0, -43.2], [2.0, -43.2], park_orin(),
    158, -158, 180,
    ["push", "push", "pull"][i], ["pull", "look", "pull"][i], "idle",
    *NIT, f"door_{i}"))

# 9: gear_vault (3 cuts!) — giant real BrassGear low tilt, wide vault two-shot, missing tooth beat
beat("gear_vault", 3, lambda i,a,b: add(a, b,
    [[0.0, 7.6, -33.0], [-6.2, 8.2, -35.0], [4.5, 7.4, -35.5]][i],
    [[0.0, 8.0, -34.5], [-4.8, 8.6, -36.2], [3.2, 7.8, -36.8]][i],
    [[0.0, 9.8, -46.8], [-1.2, 8.6, -46.5], [-2.4, 8.2, -46.8]][i],
    [[0.0, 10.6, -46.8], [-0.8, 9.0, -46.5], [-2.8, 8.8, -46.8]][i],
    [62, 58, 54][i], [58, 54, 50][i],
    [-2.4, -43.2], [2.4, -43.2], park_orin(),
    165, -165, 180,
    ["look", "point", "reach"][i], ["look", "look", "point"][i], "idle",
    *NIT, f"vault_{i}"))

# 10: insert_tooth (3 cuts!) — hoist gear tooth, click insert close-up, gears wake cheer
beat("insert_tooth", 3, lambda i,a,b: add(a, b,
    [[4.8, 6.2, -33.5], [-3.8, 5.4, -34.8], [0.0, 7.2, -31.5]][i],
    [[3.6, 5.8, -35.0], [-2.8, 5.2, -36.0], [0.0, 7.8, -33.2]][i],
    [[0.0, 7.0, -44.0], [-2.2, 6.2, -44.5], [0.0, 9.0, -46.5]][i],
    [[0.0, 7.4, -44.0], [-2.2, 6.4, -44.5], [0.0, 9.8, -46.5]][i],
    [56, 48, 62][i], [52, 44, 58][i],
    [-2.0, -41.5], [2.0, -41.5], park_orin(),
    162, -162, 180,
    ["reach", "click", "cheer"][i], ["reach", "cheer", "cheer"][i], "idle",
    *GLD, f"click_{i}"))

# 11: orin_stop (3 cuts!) — CaretakerOrin enters waving glowing lantern, 3-character wide, reaction
beat("orin_stop", 3, lambda i,a,b: add(a, b,
    [[7.4, 6.2, -32.0], [0.0, 7.4, -29.5], [-5.4, 5.6, -33.0]][i],
    [[6.2, 5.8, -33.5], [0.0, 6.8, -31.2], [-4.2, 5.4, -34.5]][i],
    [[3.6, 4.8, -40.5], [0.0, 5.2, -41.0], [-1.8, 4.6, -41.5]][i],
    [[3.2, 4.8, -40.5], [0.0, 5.4, -41.0], [-1.6, 4.7, -41.5]][i],
    [56, 62, 52][i], [52, 58, 48][i],
    [-2.6, -41.5], [0.0, -41.0], [3.2, -40.2],
    158, 175, -142,
    ["look", "shrug", "look"][i], ["look", "wave", "look"][i], ["wave", "point", "wave"][i],
    *NIT, f"orin_{i}"))

# 12: belfry_climb (3 cuts!) — real BronzeBell hero tilt, 3-shot under bell, trembling clock insert
beat("belfry_climb", 3, lambda i,a,b: add(a, b,
    [[0.0, 9.5, -28.0], [7.2, 8.8, -29.5], [-4.4, 6.4, -3.5]][i],
    [[0.0, 10.5, -30.5], [5.4, 9.2, -31.5], [-4.8, 6.6, -4.8]][i],
    [[0.0, 16.0, -43.5], [0.0, 14.5, -43.5], [-6.2, 6.2, -12.0]][i],
    [[0.0, 17.2, -43.5], [0.0, 15.2, -43.5], [-6.2, 6.4, -12.0]][i],
    [62, 58, 52][i], [58, 54, 48][i],
    [-2.6, -41.5], [0.0, -41.0], [2.8, -41.5],
    165, 175, -165,
    ["look", "look", "look"][i], ["look", "point", "look"][i], ["look", "look", "shrug"][i],
    *NIT, f"belfry_{i}"))

# 13: orin_truth (3 cuts!) — Orin close 3/4, Kite & Mina react, wide melancholic blue-hour
beat("orin_truth", 3, lambda i,a,b: add(a, b,
    [[6.0, 5.4, -32.8], [-5.2, 5.4, -33.2], [0.0, 7.6, -29.2]][i],
    [[4.8, 5.2, -34.2], [-4.0, 5.2, -34.6], [0.0, 7.2, -31.0]][i],
    [[2.8, 4.6, -41.2], [-1.4, 4.6, -41.2], [0.0, 5.4, -41.2]][i],
    [[2.6, 4.6, -41.2], [-1.2, 4.6, -41.2], [0.0, 5.6, -41.2]][i],
    [52, 52, 62][i], [48, 48, 58][i],
    [-2.6, -41.5], [0.0, -41.0], [2.8, -41.5],
    158, 172, -155,
    ["look", "look", "look"][i], ["look", "shrug", "look"][i], ["shrug", "look", "shrug"][i],
    *DSK, f"truth_{i}"))

# 14: look_at_city (3 cuts!) — sweeping plaza vista from tower side, Bakery quiet, BlankCalendar reminder
beat("look_at_city", 3, lambda i,a,b: add(a, b,
    [[0.0, 12.5, 16.0], [-4.8, 6.2, 0.5], [0.0, 7.4, 8.2]][i],
    [[0.0, 10.5, 11.5], [-6.0, 5.8, -1.2], [0.0, 6.8, 6.0]][i],
    [[0.0, 6.0, -14.0], [-14.0, 5.0, -11.0], [0.0, 4.8, -14.0]][i],
    [[0.0, 6.4, -18.0], [-13.5, 4.8, -10.8], [0.0, 5.0, -14.0]][i],
    [64, 60, 60][i], [62, 56, 56][i],
    [-2.2, -5.0], [2.2, -5.0], park_orin(),
    165, -165, 180,
    ["look", "shrug", "look"][i], ["look", "look", "point"][i], "idle",
    *NIT, f"city_{i}"))

# 15: choice_moment (3 cuts!) — 3 characters beside bell rope, Mina speaks up, Kite nods ready
beat("choice_moment", 3, lambda i,a,b: add(a, b,
    [[0.0, 6.8, -30.0], [-4.6, 5.4, -33.2], [4.6, 5.4, -33.2]][i],
    [[0.0, 6.2, -31.8], [-3.4, 5.2, -34.6], [3.4, 5.2, -34.6]][i],
    [[0.0, 5.6, -42.0], [0.0, 4.8, -41.5], [-2.2, 4.8, -41.5]][i],
    [[0.0, 5.8, -42.0], [0.0, 4.9, -41.5], [-2.0, 4.9, -41.5]][i],
    [62, 52, 52][i], [58, 48, 48][i],
    [-2.6, -41.5], [0.0, -41.5], [2.6, -41.5],
    158, 178, -158,
    ["look", "look", "point"][i], ["point", "cheer", "reach"][i], ["shrug", "look", "reach"][i],
    *DSK, f"choice_{i}"))

# 16: pull_rope (3 cuts!) — ALL 3 grab rope & pull hard, BronzeBell swings high, dramatic low heroic
beat("pull_rope", 3, lambda i,a,b: add(a, b,
    [[0.0, 6.2, -30.5], [5.8, 10.5, -28.0], [-5.2, 6.6, -32.0]][i],
    [[0.0, 5.8, -32.0], [4.2, 11.5, -30.0], [-3.8, 6.2, -33.5]][i],
    [[0.0, 6.0, -42.5], [0.0, 15.8, -43.5], [0.0, 10.5, -43.0]][i],
    [[0.0, 6.8, -42.5], [0.0, 17.0, -43.5], [0.0, 12.0, -43.0]][i],
    [60, 56, 62][i], [56, 52, 58][i],
    [-2.2, -41.5], [0.0, -41.5], [2.2, -41.5],
    155, 178, -155,
    "pull", "pull", "pull",
    *GLD, f"pull_{i}"))

# 17: midnight_chime (3 cuts!) — clock flips to 12:00!, golden sunrise ClockTower, wide plaza glows!
beat("midnight_chime", 3, lambda i,a,b: add(a, b,
    [[-4.4, 6.4, -3.5], [0.0, 9.2, 10.0], [-7.5, 8.2, 6.5]][i],
    [[-4.8, 6.6, -4.8], [0.0, 9.8, 12.5], [-5.2, 8.6, 4.0]][i],
    [[-6.2, 6.2, -12.0], [0.0, 18.0, -48.0], [0.0, 8.0, -18.0]][i],
    [[-6.2, 6.4, -12.0], [0.0, 22.0, -52.0], [0.0, 9.5, -22.0]][i],
    [52, 64, 64][i], [48, 66, 62][i],
    [-2.6, -5.0], [0.0, -5.0], [2.6, -5.0],
    162, 178, -162,
    "cheer", "cheer", "cheer",
    *SUN, f"chime_{i}"))

# 18: tomorrow_plaza (3 cuts!) — Calendar now says PICNIC TOMORROW!, 3-shot cheering, wide town joy
beat("tomorrow_plaza", 3, lambda i,a,b: add(a, b,
    [[0.0, 7.2, 8.0], [4.2, 6.2, 4.5], [0.0, 8.8, 13.5]][i],
    [[-0.8, 6.6, 5.8], [2.8, 5.8, 3.2], [0.0, 9.4, 15.8]][i],
    [[0.0, 4.8, -13.5], [0.0, 4.8, -5.0], [0.0, 7.8, -22.0]][i],
    [[0.0, 5.0, -14.0], [0.0, 5.0, -5.0], [0.0, 8.8, -26.0]][i],
    [62, 58, 66][i], [58, 54, 68][i],
    [-2.8, -5.0], [0.0, -5.0], [2.8, -5.0],
    165, 178, -165,
    ["wave", "cheer", "cheer"][i], ["cheer", "wave", "cheer"][i], ["cheer", "cheer", "wave"][i],
    *SUN, f"plaza_{i}"))

# 19: payoff_end (3 cuts!) — real BreadBasket + Orin lantern insert, warm 3-shot finale, soaring pullback w/ Sparrow!
beat("payoff_end", 3, lambda i,a,b: add(a, b,
    [[1.6, 4.8, 0.4], [-3.8, 5.8, 3.6], [0.0, 7.8, 10.5]][i],
    [[0.8, 4.4, -0.6], [-2.2, 5.4, 2.6], [0.0, 9.5, 17.5]][i],
    [[-0.2, 2.8, -4.6], [0.0, 4.8, -5.0], [0.0, 8.5, -24.0]][i],
    [[-0.2, 3.0, -4.6], [0.0, 5.0, -5.0], [0.0, 10.5, -28.0]][i],
    [50, 56, 64][i], [46, 52, 68][i],
    [-2.8, -5.2], [0.0, -5.0], [2.8, -5.2],
    160, 178, -160,
    ["cheer", "wave", "cheer"][i], ["wave", "cheer", "cheer"][i], ["shrug", "cheer", "wave"][i],
    *SUN, f"end_{i}"))

rows = []
for s in shots:
    p0, p1, l0, l1 = s["p0"], s["p1"], s["l0"], s["l1"]
    kp, fp, op = s["kp"], s["fp"], s["op"]
    rows.append(
        f'\t{{ t0={s["t0"]}, t1={s["t1"]}, '
        f'p0=Vector3.new({p0[0]},{p0[1]},{p0[2]}), p1=Vector3.new({p1[0]},{p1[1]},{p1[2]}), '
        f'l0=Vector3.new({l0[0]},{l0[1]},{l0[2]}), l1=Vector3.new({l1[0]},{l1[1]},{l1[2]}), '
        f'fov0={s["fov0"]}, fov1={s["fov1"]}, '
        f'kp=Vector2.new({kp[0]},{kp[1]}), fp=Vector2.new({fp[0]},{fp[1]}), op=Vector2.new({op[0]},{op[1]}), '
        f'ky={s["ky"]}, fy={s["fy"]}, oy={s["oy"]}, '
        f'ka="{s["ka"]}", fa="{s["fa"]}", oa="{s["oa"]}", '
        f'clock={s["clock"]}, bright={s["bright"]}, mood="{s["mood"]}", label="{s["label"]}" }},'
    )

t_chime = lines["midnight_chime"]["start"]
t_picnic = lines["tomorrow_plaza"]["start"]
t_click = lines["insert_tooth"]["start"]
t_pull = lines["pull_rope"]["start"]
t_door = lines["tower_door"]["start"]

luau = f"""--!strict
-- AUTO-GENERATED by generate_full_director.py ({len(shots)} shots, 0..{D:.2f}s)
local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")

local world = Workspace:WaitForChild("V4FullWorld")
local dyn = world:WaitForChild("Dynamic")
local gu = Workspace:WaitForChild("GravityUmbrella")
local kite = gu:WaitForChild("LeadDummy") :: Model
local friend = gu:WaitForChild("Friend") :: Model
local orin = gu:WaitForChild("CaretakerOrin") :: Model

local sparrow = dyn:FindFirstChild("RealSparrow") :: Model?
local calBoard = dyn:FindFirstChild("BlankCalendarBoard")
local clockSign = dyn:FindFirstChild("ClockDialSign")
local g1 = dyn:FindFirstChild("MainBrassGear") :: Model?
local g2 = dyn:FindFirstChild("SideBrassGear") :: Model?
local bell = dyn:FindFirstChild("RealBronzeBell") :: Model?
local ironBar = dyn:FindFirstChild("TowerIronBar") :: BasePart?
local compass = dyn:FindFirstChild("BrassCompass")
local needle = compass and compass:FindFirstChild("Needle") :: BasePart?
local tooth = dyn:FindFirstChild("GoldenGearTooth") :: Model?
local lantern = dyn:FindFirstChild("OrinLantern") :: BasePart?
local bread = dyn:FindFirstChild("BreadBasket_Hero") :: Model?

local rayGround = RaycastParams.new()
rayGround.FilterType = Enum.RaycastFilterType.Include
rayGround.FilterDescendantsInstances = {{ Workspace.Terrain }}
local function groundY(x: number, z: number): number
	local r = Workspace:Raycast(Vector3.new(x, 80, z), Vector3.new(0, -140, 0), rayGround)
	return r and r.Position.Y or 2.20
end

-- Cache Motor6D rest C0s ONCE
if not _G.E08V4F_REST then
	local function cap(rig: Model)
		local t = {{}}
		for _, d in ipairs(rig:GetDescendants()) do
			if d:IsA("Motor6D") then t[d.Name] = {{ m = d, c0 = d.C0 }} end
		end
		return t
	end
	local function off(rig: Model): number
		local cf, sz = rig:GetBoundingBox()
		return rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	end
	_G.E08V4F_REST = {{
		k = cap(kite), f = cap(friend), o = cap(orin),
		kOff = off(kite), fOff = off(friend), oOff = off(orin),
		g1Base = g1 and g1:GetPivot() or CFrame.new(),
		g2Base = g2 and g2:GetPivot() or CFrame.new(),
		bellBase = bell and bell:GetPivot() or CFrame.new(),
		ironBase = ironBar and ironBar.CFrame or CFrame.new(),
		needleBase = needle and needle.CFrame or CFrame.new(),
	}}
end
local R = _G.E08V4F_REST

local function ease(u: number): number
	u = math.clamp(u, 0, 1)
	return u * u * (3 - 2 * u)
end

local function dirAngles(d: Vector3): (number, number)
	local m = d.Magnitude
	if m < 1e-4 then return 0, 0 end
	return math.atan2(-d.X, -d.Z), math.asin(math.clamp(d.Y / m, -1, 1))
end

local function blendDir(d1: Vector3, d2: Vector3, u: number): Vector3
	local y1, p1 = dirAngles(d1); local y2, p2 = dirAngles(d2)
	local dy = ((y2 - y1 + math.pi) % (2 * math.pi)) - math.pi
	local yaw = y1 + dy * u; local pitch = p1 + (p2 - p1) * u
	return Vector3.new(-math.sin(yaw) * math.cos(pitch), math.sin(pitch), -math.cos(yaw) * math.cos(pitch))
end

-- Continuous ALIVE character acting every single frame (breathing bob + head tracking + beat pose!)
local function applyPose(motors: any, action: string, t: number, phase: number)
	for _, e in pairs(motors) do
		if e.m and e.m.Parent then e.m.C0 = e.c0; e.m.Transform = CFrame.identity end
	end
	local rs = motors["Right Shoulder"] or motors["RightShoulder"]
	local ls = motors["Left Shoulder"] or motors["LeftShoulder"]
	local rh = motors["Right Hip"] or motors["RightHip"]
	local lh = motors["Left Hip"] or motors["LeftHip"]
	local neck = motors["Neck"]
	local r6 = motors["Right Shoulder"] ~= nil
	local sgn = r6 and 1 or -1
	local breathe = math.sin(t * 3.1 + phase) * 0.08
	local headSw = math.sin(t * 2.1 + phase) * 0.16

	if neck then neck.m.C0 = neck.c0 * CFrame.Angles(breathe * 0.6, headSw, 0) end

	if action == "wave" and rs then
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (2.35 + math.sin(t * 7.5 + phase) * 0.42))
		if ls then ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (0.18 + breathe)) end
	elseif action == "point" and rs then
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (1.48 + math.sin(t * 3.8 + phase) * 0.14))
		if ls then ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (0.22 + breathe)) end
	elseif action == "shrug" and rs and ls then
		rs.m.C0 = rs.c0 * CFrame.Angles(0.35, 0, sgn * (0.98 + breathe * 1.4))
		ls.m.C0 = ls.c0 * CFrame.Angles(0.35, 0, -sgn * (0.98 + breathe * 1.4))
	elseif action == "reach" and rs and ls then
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (1.65 + math.sin(t * 4.2 + phase) * 0.22))
		ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (1.15 + math.sin(t * 4.2 + phase) * 0.16))
	elseif action == "click" and rs and ls then
		local snap = math.sin(t * 9.0) * 0.25
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (1.85 + snap))
		ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (1.55 - snap * 0.5))
	elseif action == "push" and rs and ls then
		local shove = math.sin(t * 6.5 + phase) * 0.26
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (1.58 + shove))
		ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (1.58 + shove))
	elseif action == "pull" and rs and ls then
		local yank = math.sin(t * 8.0 + phase) * 0.42
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (2.25 + yank))
		ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (2.25 + yank))
	elseif action == "cheer" and rs and ls then
		local bounce = math.sin(t * 7.8 + phase) * 0.28
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (2.68 + bounce))
		ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (2.68 - bounce))
	elseif action == "walk" or action == "run" then
		local spd = (action == "run") and 12.0 or 8.2
		local amp = (action == "run") and 0.80 or 0.55
		local sw = math.sin(t * spd + phase) * amp
		if rs then rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * -sw * 0.72) end
		if ls then ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * -sw * 0.72) end
		if rh then rh.m.C0 = rh.c0 * CFrame.Angles(0, 0, sgn * sw) end
		if lh then lh.m.C0 = lh.c0 * CFrame.Angles(0, 0, -sgn * sw) end
	else
		-- Alive idle: gentle arm sway + breathing (NEVER frozen!)
		if rs then rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (0.14 + breathe * 1.2)) end
		if ls then ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * (0.14 + breathe * 1.2)) end
	end
end

local MOODS = {{
	day = {{ Color3.fromRGB(142,148,162), Color3.fromRGB(164,172,186) }},
	gold = {{ Color3.fromRGB(178,150,118), Color3.fromRGB(198,168,132) }},
	dusk = {{ Color3.fromRGB(146,132,138), Color3.fromRGB(160,142,146) }},
	bluehour = {{ Color3.fromRGB(122,140,176), Color3.fromRGB(140,158,194) }},
	sunrise = {{ Color3.fromRGB(204,176,136), Color3.fromRGB(224,196,154) }},
}}

local SHOTS = {{
{chr(10).join(rows)}
}}

local function getShot(t: number)
	t = math.clamp(t, 0, {D:.3f})
	for _, s in ipairs(SHOTS) do
		if t >= s.t0 and t <= s.t1 then return s end
	end
	return SHOTS[#SHOTS]
end

local function setSignText(m: Instance?, main: string, sub: string?, mainColor: Color3?)
	if not m then return end
	local b = m:FindFirstChild("Board")
	local gui = b and b:FindFirstChild("FaceGui")
	if not gui then return end
	local ml = gui:FindFirstChild("MainText") :: TextLabel?
	if ml then ml.Text = main; if mainColor then ml.TextColor3 = mainColor end end
	local sl = gui:FindFirstChild("SubText") :: TextLabel?
	if sl and sub then sl.Text = sub end
end

local function frame(t: number)
	local s = getShot(t)
	local u = ease((t - s.t0) / math.max(0.01, s.t1 - s.t0))

	Lighting.ClockTime = s.clock
	Lighting.Brightness = s.bright
	local mc = MOODS[s.mood] or MOODS.day
	Lighting.Ambient = mc[1]; Lighting.OutdoorAmbient = mc[2]

	-- Alive vertical bounce during walk/run/cheer
	local kb = (s.ka == "run" or s.ka == "cheer") and math.abs(math.sin(t * 9.0)) * 0.25 or math.sin(t * 3.1) * 0.04
	local fb = (s.fa == "run" or s.fa == "cheer") and math.abs(math.sin(t * 9.0 + 1.1)) * 0.25 or math.sin(t * 3.1 + 1.1) * 0.04
	local ob = (s.oa == "cheer") and math.abs(math.sin(t * 8.5 + 2.0)) * 0.22 or math.sin(t * 3.1 + 2.0) * 0.04

	kite:PivotTo(CFrame.new(s.kp.X, groundY(s.kp.X, s.kp.Y) + R.kOff + kb, s.kp.Y) * CFrame.Angles(0, math.rad(s.ky), 0))
	friend:PivotTo(CFrame.new(s.fp.X, groundY(s.fp.X, s.fp.Y) + R.fOff + fb, s.fp.Y) * CFrame.Angles(0, math.rad(s.fy), 0))
	orin:PivotTo(CFrame.new(s.op.X, groundY(s.op.X, s.op.Y) + R.oOff + ob, s.op.Y) * CFrame.Angles(0, math.rad(s.oy), 0))

	applyPose(R.k, s.ka, t, 0.0)
	applyPose(R.f, s.fa, t, 1.3)
	applyPose(R.o, s.oa, t, 2.6)

	-- Dynamic story props synced to EXACT spoken narration!
	if t >= {t_picnic:.2f} then
		setSignText(calBoard, "PICNIC DAY!", "TOMORROW: OPEN!", Color3.fromRGB(28, 128, 62))
	else
		setSignText(calBoard, " ", "TOMORROW:  ______", Color3.fromRGB(40, 40, 40))
	end
	if t >= {t_chime:.2f} then
		setSignText(clockSign, "12:00", "MIDNIGHT!", Color3.fromRGB(255, 232, 92))
	else
		setSignText(clockSign, "11:59", "TOWN CLOCK", Color3.fromRGB(255, 198, 72))
	end

	-- Spinning brass compass needle
	if needle then
		local spin = (t < 28.0) and (t * 4.5) or math.sin(t * 2.0) * 0.08
		needle.CFrame = R.needleBase * CFrame.Angles(0, spin, 0)
	end

	-- Golden gear tooth floats beside Mina/Kite during clue & insert beats, hides elsewhere
	if tooth then
		if t >= 22.0 and t < 33.0 then
			tooth:PivotTo(CFrame.new(20.9, groundY(20.9, -9.8) + 3.6 + math.sin(t * 3.0) * 0.15, -9.8) * CFrame.Angles(0, t * 2.0, 0))
		elseif t >= 52.0 and t < 59.0 then
			tooth:PivotTo(CFrame.new(-1.8, groundY(-1.8, -44.2) + 5.6 + math.sin(t * 4.0) * 0.18, -44.2) * CFrame.Angles(0, t * 2.4, 0))
		else
			tooth:PivotTo(CFrame.new(0, -120, 0))
		end
	end

	-- Heavy iron bar lifts after tower_door beat
	if ironBar then
		local lift = (t > {t_door:.2f} + 2.5) and math.min(4.0, (t - ({t_door:.2f} + 2.5)) * 1.4) or 0
		ironBar.CFrame = R.ironBase * CFrame.new(0, lift, 0)
	end

	-- Giant BrassGears spin awake after insert_tooth!
	local gearSpin = (t >= {t_click:.2f} + 1.8) and ((t - {t_click:.2f}) * 0.95) or 0
	if g1 then g1:PivotTo(R.g1Base * CFrame.Angles(0, 0, gearSpin)) end
	if g2 then g2:PivotTo(R.g2Base * CFrame.Angles(0, 0, -gearSpin * 1.35)) end

	-- Real BronzeBell swings dramatically during pull_rope & midnight_chime!
	if bell then
		local sw = (t >= {t_pull:.2f} and t <= {t_chime:.2f} + 6.0) and math.sin((t - {t_pull:.2f}) * 4.8) * 0.52 or 0
		bell:PivotTo(R.bellBase * CFrame.Angles(sw, 0, 0))
	end

	-- Orin's glowing lantern follows Orin's right hand!
	if lantern then
		if s.op.Y > -80 then
			lantern.CFrame = CFrame.new(s.op.X + 1.35, groundY(s.op.X, s.op.Y) + 4.4 + math.sin(t * 4.0) * 0.15, s.op.Y + 0.6)
		else
			lantern.CFrame = CFrame.new(0, -120, 0)
		end
	end

	-- ONE locked RealSparrow gliding overhead
	if sparrow then
		local bx = math.sin(t * 0.48) * 9.5 + 1.2
		local by = 15.8 + math.cos(t * 0.95) * 1.2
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
	return s.label
end

_G.E08V4F = {{ frame = frame, count = #SHOTS, dur = {D:.3f} }}
return "LOADED_V4_FULL:" .. tostring(#SHOTS)
"""

(V4 / "frame_full.luau").write_text(luau, encoding="utf-8")
print(f"Generated frame_full.luau: {len(shots)} shots covering 0..{D:.2f}s (median {(D/len(shots)):.2f}s/shot)")
