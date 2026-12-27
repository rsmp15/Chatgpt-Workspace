import json, os, subprocess, threading, queue, pathlib, sys, time
base=pathlib.Path(os.environ["LOCALAPPDATA"])/"Roblox"
bins=sorted(base.glob("Versions/*/StudioMCP.exe"),key=lambda x:x.stat().st_mtime,reverse=True)
if not bins: raise RuntimeError("StudioMCP missing")
p=subprocess.Popen([str(bins[0])],cwd=str(base),stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True,encoding="utf-8",errors="replace",bufsize=1,creationflags=getattr(subprocess,"CREATE_NO_WINDOW",0))
msgs=queue.Queue()
def read():
    for line in p.stdout:
        try: msgs.put(json.loads(line))
        except ValueError: pass
threading.Thread(target=read,daemon=True).start()
seq=0
def send(obj):
    p.stdin.write(json.dumps(obj,separators=(",",":"))+"\n");p.stdin.flush()
def request(method,params=None,timeout=35):
    global seq
    seq+=1
    call=seq
    send({"jsonrpc":"2.0","id":call,"method":method,"params":params or {}})
    while True:
        x=msgs.get(timeout=timeout)
        if x.get("id")==call:return x
try:
    init=request("initialize",{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"FrameStudioLocal","version":"1.0"}})
    if "result" not in init: raise RuntimeError(str(init.get("error")))
    send({"jsonrpc":"2.0","method":"notifications/initialized"})
    request("tools/list")
    for attempt in range(10):
        listing=request("tools/call",{"name":"list_roblox_studios","arguments":{}},timeout=60)
        studios=json.loads(listing["result"]["content"][0]["text"]).get("studios",[])
        if studios: break
        time.sleep(1.5)
    if "--list" in sys.argv: print(json.dumps(studios));sys.exit(0)
    target=os.environ.get("STUDIO_TARGET","Gravity-Umbrella-Dummy-V3.rbxl")
    matching=[s for s in studios if s.get("id")==target or s.get("file")==target]
    if len(matching)!=1: raise RuntimeError("Expected exact Studio target "+target+"; got "+str(studios))
    studio=matching[0]; sid=studio["id"]
    commands=json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8-sig"))
    print(json.dumps({"Studio":studio},ensure_ascii=True))
    for cmd in commands:
        name=cmd["name"];args=cmd.get("arguments",{});args["studio_id"]=sid
        if name not in {"get_studio_state","execute_luau","search_game_tree","screen_capture","start_stop_play","video_capture","get_console_output","save_place","close_place","open_place","list_place","multi_edit","inspect_instance","search_asset","insert_asset"}:
            raise RuntimeError("Tool outside approved local workflow: "+name)
        result=request("tools/call",{"name":name,"arguments":args},timeout=cmd.get("timeout",90))
        out=result.get("result",result.get("error",{}))
        for item in out.get("content",[]):
            if item.get("type")=="image":
                import base64
                dest=pathlib.Path(cmd.get("image_path","studio-capture.png"))
                dest.write_bytes(base64.b64decode(item["data"]))
                item["data"]="(saved "+str(dest)+")"
        print(json.dumps({"tool":name,"result":out},ensure_ascii=True))
        if ("error" in result or out.get("isError")) and name != "insert_asset": raise RuntimeError("Tool failed: "+name)
finally:
    p.terminate()




