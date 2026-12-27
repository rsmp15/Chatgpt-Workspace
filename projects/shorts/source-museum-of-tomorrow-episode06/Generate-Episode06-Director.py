from pathlib import Path
P=Path(__file__).parent
old=P.parent/'Kite-The-Door-for-Two-Episode05'/'Episode05-Director.client.luau'
s=old.read_text(encoding='utf-8-sig').splitlines()
a=(P/'Episode06-Action.luau').read_text(encoding='utf-8-sig')
a=a.replace('d.Transparency=i==13 or i==14 and .22 or 1;if i==13 then d.Transparency=.22 end','d.Transparency=(i==13 or i==14) and .22 or 1')
before,after=a.split('local ctx={}',1)
header='\n'.join(s[1:14]).replace('local E=S:WaitForChild("TransitProof")','local E=S:WaitForChild("IKTargets")')
common='\n'.join(s[19:66])
helper='\n'.join(s[92:95])
expression='\n'.join(s[137:178])
tail='\n'.join(s[311:]).replace('Play The Door for Two','Play Museum of Tomorrow').replace('Episode05Director','Episode06Director')
template='\n'.join([header,'local D=__DURATION__',common,'local BEATS=__BEATS__','local SHOTS=__SHOTS__',helper,before,expression,'local ctx={}',after,tail])
(P/'Episode06-Director.template.luau').write_text(template,encoding='utf-8')
print('director template',len(template))

