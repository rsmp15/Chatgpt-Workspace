from pathlib import Path
p=Path('Episode06-Action.luau');s=p.read_text(encoding='utf-8-sig')
s=s.replace('local g=grades[st];Lighting.ClockTime=g[1];Lighting.Brightness=g[2];local grade=Lighting:FindFirstChild("TransitGrade");if grade then grade.TintColor=g[3]end','local g=grades[st];Lighting.ClockTime=g[1];Lighting.Brightness=g[2]*.83;Lighting.ExposureCompensation=-.10;local grade=Lighting:FindFirstChild("TransitGrade");if grade then grade.TintColor=g[3];grade.Saturation=-.06;grade.Contrast=.08;grade.Brightness=-.04 end')
s=s.replace('at=center:Lerp(p,.22);eye=at+V(-2.9,1.15,6.6):Lerp(V(-2.6,1.15,6.2),u)','at=center:Lerp(p,.22);eye=at+V(-3.4,1.7,8.0):Lerp(V(-3.1,1.6,7.5),u)')
s=s.replace('at=center:Lerp(p,.32)-V(0,.45,0);eye=at+V(-7.25,1.5,-1.1):Lerp(V(-6.75,1.3,-.95),u)','at=center:Lerp(p,.32)-V(0,.45,0);eye=at+V(-9.0,2.25,3.2):Lerp(V(-8.4,2.05,3.0),u)')
s=s.replace('at=p:Lerp(center,.18);eye=at+V(4.2,1.9,-2.5):Lerp(V(3.8,1.7,-2.2),u);fov=59','at=p:Lerp(center,.36);eye=at+V(7.2,3.1,4.6):Lerp(V(6.6,2.85,4.3),u);fov=59')
s=s.replace('at=p:Lerp(center,.04);eye=at+V(-3.0,1.1,2.8):Lerp(V(-2.55,.92,2.5),u);fov=53','at=p:Lerp(center,.14);eye=at+V(5.8,3.4,4.0):Lerp(V(5.3,3.1,3.7),u);fov=55')
s=s.replace('at=p;eye=at+V(-2.6,1.12,3.5):Lerp(V(-2.2,.94,3.0),u);fov=54','at=p;eye=at+V(3.8,2.85,4.3):Lerp(V(3.35,2.55,3.85),u);fov=55')
s=s.replace('at=p:Lerp(center,.20)-V(0,.50,0);eye=at+V(4.8,-1.12,4.5);','at=p:Lerp(center,.20)-V(0,.30,0);eye=at+V(6.3,-.72,5.5);')
s=s.replace('at=center:Lerp(p,.20)-V(0,.40,0);eye=at+V(-5.2,2.3,5.9):Lerp(V(-4.7,2.1,5.4),u)','at=center:Lerp(p,.20)-V(0,.40,0);eye=at+V(-6.8,2.8,7.0):Lerp(V(-6.3,2.5,6.5),u)')
# Stage star mounting is face-forward on the front of the same cart, and the hand reaches from a side rather than across the body.
s=s.replace('p=pos2(-1.48,cp.Z+2.65);r=pos2(1.55,cp.Z+2.65);look(sp);Lt=world(sp);lw=wave(u,.50,.62,.92,1)','p=pos2(-1.05,cp.Z+2.75);r=pos2(1.65,cp.Z+2.5);look(sp);Lt=world(sp);Rt=nil;rw=0;lw=wave(u,.50,.62,.92,1)')
# The final cart close-up avoids the plinth by using the plus-z side and high angle.
s=s.replace('eye=at+V(3.2,3.5,-3.9):Lerp(V(2.7,2.9,-3.2),u)','eye=at+V(3.7,3.8,4.9):Lerp(V(3.2,3.3,4.2),u)')
# Opening and reveal show full prop and both reactions; museum wheel moves outside plinth before being followed.
s=s.replace('wp=V(.58,2.97,1.5):Lerp(V(.65,1.0,-.5),phase(u,.15,.75))','wp=V(1.72,2.97,1.0):Lerp(V(2.53,1.0,-.45),phase(u,.15,.75))')
# For each hand interaction the camera uses an identified foreground actor avoidance setup.
s=s.replace('cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CF(eye,at);','if (m=="hands"or m=="contact"or m=="prop") and ctx.i==16 then eye=at+V(-6.4,4.1,3.1)end\n if (m=="hands"or m=="contact"or m=="prop") and ctx.i==3 then eye=at+V(4.1,2.9,-3.7)end\n if (m=="hands"or m=="contact") and ctx.i==8 then eye=at+V(-5.6,2.8,5.3)end\n cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CF(eye,at);')
p.write_text(s,encoding='utf-8')

