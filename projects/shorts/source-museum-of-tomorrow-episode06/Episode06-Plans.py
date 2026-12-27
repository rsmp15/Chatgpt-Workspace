from pathlib import Path
P=Path(__file__).parent
f=P/'Build-Episode06-Timeline.py'
s=f.read_text(encoding='utf-8-sig')
start=s.index('plans=[');end=s.index('\nbeats=[]',start)
plans=[
[('widefront','my trophy'),('prop','smashed'),('lead','competition'),('rival','strange museum'),('sign','tomorrow')],
[('establish','in our town'),('sign','museum'),('prop','displays'),('contact','change'),('front','happens')],
[('prop','cracked trophy'),('rival','rival'),('hands','red wheel'),('low','matched'),('front','parade')],
[('establish','workshop'),('track','ran'),('prop','festival cart'),('low','three wheels'),('hands','fourth')],
[('side','held'),('contact','steady'),('hands','pushed'),('prop','axle'),('rival','clicked')],
[('widefront','cart rolled'),('low','downhill'),('contact','grabbed'),('side','handles'),('track','pulled'),('front','schoolyard')],
[('establish','school dancers'),('prop','ribbons'),('high','tangled'),('rival','couldn'),('side','music')],
[('side','rival held'),('contact','pole'),('hands','unwrapped'),('prop','ribbon'),('track','lifted'),('front','through')],
[('establish','golden star'),('prop','fell'),('low','bounced'),('track','greenhouse'),('hands','flowerpot')],
[('side','lifted'),('contact','together'),('low','bottom'),('prop','forecast'),('rival','rainstorm')],
[('establish','weather tower'),('prop','indicator'),('high','swing'),('lead','dark clouds'),('sign','festival square')],
[('widefront','tried'),('prop','flying blue'),('contact','caught'),('hands','corner'),('high','stretched'),('rival','cart')],
[('establish','square'),('widefront','rain'),('high','flooded'),('prop','trophy'),('low','edge')],
[('side','reached'),('contact','held'),('hands','arm'),('prop','caught'),('rival','puddle')],
[('widefront','pushed'),('side','planter'),('hands','drain'),('high','water rushed'),('prop','dried')],
[('establish','clock'),('track','cart rolled'),('widefront','festival stage'),('hands','golden star'),('prop','socket'),('rival','socket')],
[('widefront','lights'),('prop','flickered'),('contact','trophy'),('lead','undamaged'),('rival','tomorrow')],
[('establish','museum'),('prop','vanished'),('widefront','shiny'),('hands','name'),('rival','engraved')],
[('front','jealous'),('rival','saved'),('contact','turned'),('prop','around'),('lead','my name')],
[('side','laughed'),('contact','together'),('prop','display'),('establish','cart'),('widefront','two drivers')]
]
f.write_text(s[:start]+'plans='+repr(plans)+s[end:],encoding='utf-8')

