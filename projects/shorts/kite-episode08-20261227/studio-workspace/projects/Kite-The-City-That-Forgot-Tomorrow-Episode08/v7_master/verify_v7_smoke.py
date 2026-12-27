"""Real Studio regression: frames surrounding the former 5.33-second finale flash."""
from render_v7 import *
from PIL import ImageDraw
b=Bridge()
try:
    b.setup()
    p=HERE/"smoke_gap"
    p.mkdir(exist_ok=True)
    previous=None; receipts=[]
    for i in range(150,167):
        label,data=b.frame(i/FPS,f"gap_{i}",previous)
        path=p/f"f_{i:05d}.jpg";atomic_bytes(path,data)
        receipts.append({"frame":i,"t":i/FPS,"label":label,"sha256":digest(path)})
        previous=label
    assert all(x["label"]=="hook_2" if x["t"]<SHOTS[3]["t0"] else x["label"]=="signs_0" for x in receipts)
    assert len(set(r["sha256"] for r in receipts))>10
    sheet=Image.new("RGB",(4*220,392),(15,15,18))
    for col,i in enumerate([159,160,161,162]):
        im=Image.open(p/f"f_{i:05d}.jpg").resize((220,391))
        d=ImageDraw.Draw(im);d.rectangle((0,365,220,391),fill=(10,10,10));d.text((8,369),f"{i/FPS:.3f}s {expected(i/FPS)}",fill="white")
        sheet.paste(im,(col*220,0))
    sheet.save(HERE/"V7-gap-regression.jpg",quality=93)
    atomic_json(HERE/"gap_smoke.json",{"status":"PASS","frames":receipts})
    print("PASS: actual captured regression 17 frames, correct contiguous labels, varying images")
finally:b.close()
