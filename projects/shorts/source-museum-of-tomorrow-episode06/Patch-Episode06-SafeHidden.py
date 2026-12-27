from pathlib import Path
p=Path('Episode06-Action.luau');s=p.read_text(encoding='utf-8-sig')
s=s.replace('local hidden=CF(0,-2000,0);local nbase=Note.CFrame','local hidden=CF(0,-70,0);local nbase=Note.CFrame;local prizeName=Prize:WaitForChild("Nameplate"):WaitForChild("Display"):WaitForChild("Text")')
s=s.replace('local function markName(s)Prize.Nameplate.Display.Text.Text=s end','local function markName(s)if prizeName.Parent then prizeName.Text=s end end')
s=s.replace('Museum.BrokenTrophy:PivotTo(i>=18 and hidden or base.Broken)','Museum.BrokenTrophy:PivotTo(i>=18 and hidden or base.Broken);Museum.FutureLabel.Display.Text.Text=i>=18 and "TOMORROW CHANGED" or "BROKEN TOMORROW"')
s=s.replace('if (m=="hands"or m=="contact"or m=="prop") and ctx.i==16','if (m=="hands"or m=="contact"or m=="prop") and ctx.i==14 then eye=at+V(-.75,2.35,6.0)end\n if (m=="hands"or m=="contact"or m=="prop") and ctx.i==16')
s=s.replace('Lighting.ExposureCompensation=-.10','Lighting.ExposureCompensation=-.17;Lighting.Ambient=C(110,115,130);Lighting.OutdoorAmbient=C(123,131,151);Lighting.GlobalShadows=true')
p.write_text(s,encoding='utf-8')

