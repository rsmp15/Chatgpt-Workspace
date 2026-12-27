from pathlib import Path
p=Path('Episode06-Action.luau');s=p.read_text(encoding='utf-8-sig')
marker='cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CF(eye,at);'
replacement='''-- Release-only shot coverage. Native review identified nine narrow motion collisions.
 if s.name=="04-04-low" then at=p+V(0,.50,0);eye=at+V(4.5,2.55,-4.6);fov=57
 elseif s.name=="06-06-front" then at=center:Lerp(p,.32)-V(0,.35,0);eye=at+V(-6.8,4.15,-7.4);fov=60
 elseif s.name=="09-04-track" then at=p:Lerp(center,.25);eye=at+V(-6.6,6.15,-4.8):Lerp(V(-6.1,5.75,-4.5),u);fov=59
 elseif s.name=="10-02-contact" then at=p:Lerp(center,.18);eye=at+V(-7.0,3.8,-4.7);fov=58
 elseif s.name=="10-03-low" then at=p:Lerp(center,.18);eye=at+V(6.5,2.5,-5.8);fov=59
 elseif s.name=="15-05-prop" then at=ctx.off+V(2.0,.95,1.0);eye=at+V(-2.0,7.2,-4.7);fov=59
 elseif s.name=="16-03-widefront" then at=center:Lerp(p,.32)-V(0,.40,0);eye=at+V(-7.0,4.5,-8.1);fov=60
 elseif s.name=="16-04-hands" then at=p:Lerp(center,.18);eye=at+V(-6.7,4.0,-4.5);fov=60
 elseif s.name=="16-05-prop" then at=p;eye=at+V(5.6,3.4,-4.6);fov=57
 elseif s.name=="16-06-rival" then at=center:Lerp(p,.15);eye=at+V(5.7,2.8,-6.4);fov=58 end
 '''
assert marker in s;s=s.replace(marker,replacement+marker);p.write_text(s,encoding='utf-8')

