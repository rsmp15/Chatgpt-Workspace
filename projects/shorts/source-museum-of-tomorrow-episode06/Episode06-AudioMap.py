from pathlib import Path
P=Path(__file__).parent
p=P/'Build-Episode06-Audio.py';s=p.read_text(encoding='utf-8-sig')
start=s.index('keys=');end=s.index('\nlines=',start)
keys="TROPHY SMASHED MUSEUM TOMORROW DISASTER WHEEL PARADE WORKSHOP FESTIVAL CART AXLE CLICKED DOWNHILL HANDLES SCHOOLYARD RIBBONS TANGLED POLE UNWRAPPED FLAGS STAR GREENHOUSE FLOWERPOT FORECAST RAINSTORM WEATHER WIND CLOUDS COVER SQUARE FLOODED EDGE CAUGHT PUDDLE PLANTER DRAIN CLOCK NOON STAGE SOCKET LIGHTS CHEERED VANISHED NAME ENGRAVED TOGETHER SEATS".split()
s=s[:start]+'keys='+repr(set(keys))+s[end:]
s=s.replace('[(0,4,110),(4,7,130.81),(7,10,146.83),(10,13,123.47),(13,16,98),(16,18,110),(18,20,130.81)]','[(0,3,123.47),(3,6,98.0),(6,8,146.83),(8,10,130.81),(10,12,110),(12,15,98),(15,17,164.81),(17,20,123.47)]')
s=s.replace('.009*np.sin(2*np.pi*110*t)+.0035*np.sin(2*np.pi*164.81*t)+.002*np.sin(2*np.pi*220*t)', '.008*np.sin(2*np.pi*123.47*t)+.0035*np.sin(2*np.pi*185*t)+.002*np.sin(2*np.pi*246.94*t)')
start=s.index('ev(1,');end=s.index('\nadd(0,voice48',start)
events=[
(1,.28,"trophy exhibit shimmer","sweep",.045,240,.38),
(3,.18,"wheel rolls out","hit",.07,135,.20),(3,.73,"wheel reaches floor","hit",.07,125,.22),
(4,.38,"workshop arrival","puff",.045,120,.40),
(5,.29,"wheel approaches axle","puff",.045,120,.23),(5,.72,"axle clicks","hit",.085,155,.22),
(6,.12,"cart starts rolling","sweep",.055,100,.70),(6,.28,"grab handles","hit",.07,105,.19),(6,.68,"wheels stop","hit",.07,90,.24),
(7,.25,"ribbon flutters","puff",.05,100,.60),
(8,.28,"ribbon held","puff",.045,130,.34),(8,.76,"free ribbon","sweep",.05,175,.45),
(9,.13,"star slips","hit",.06,195,.20),(9,.74,"star lands","hit",.07,180,.18),
(10,.22,"pot lifted","hit",.065,72,.24),(10,.67,"paper forecast unfolds","puff",.06,125,.34),
(11,.25,"wind rattles gauge","sweep",.05,115,.74),
(12,.30,"catch flying cover","puff",.08,130,.42),(12,.66,"cover stretches","puff",.06,110,.45),
(13,.10,"rain begins","puff",.055,120,1.20),(13,.55,"trophy scrapes","sweep",.055,110,.50),
(14,.33,"two handed catch","hit",.08,145,.25),(14,.7,"trophy safely raised","sweep",.04,160,.25),
(15,.23,"planter slides","sweep",.065,82,.60),(15,.55,"water drains","puff",.08,108,.80),
(16,.14,"cart arrives","hit",.065,88,.24),(16,.62,"star approaching","puff",.04,150,.30),(16,.89,"star clicks into socket","hit",.08,240,.28),
(17,.37,"trophy rises","sweep",.045,230,.42),(17,.70,"festival light payoff","hit",.065,260,.25),
(18,.42,"museum shimmer","sweep",.052,250,.52),
(19,.61,"name revealed","sweep",.06,235,.45),
(20,.15,"two hands hold trophy","hit",.05,145,.20)
]
s=s[:start]+'\n'.join('ev(*'+repr(e)+')'for e in events)+s[end:]
p.write_text(s,encoding='utf-8')

