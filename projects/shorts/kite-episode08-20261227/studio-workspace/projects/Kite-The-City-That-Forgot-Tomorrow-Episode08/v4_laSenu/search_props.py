import json, pathlib, subprocess, sys, os

V4 = pathlib.Path(__file__).parent
PROJ = V4.parent
queries = ["bread basket", "brass gear cog", "stone arch bridge", "bronze bell", "wooden desk", "vintage compass"]
cmds = [{"name": "search_asset", "arguments": {"query": q, "asset_type": "Model", "limit": 4}} for q in queries]
cmd_file = V4 / "search_props.json"
cmd_file.write_text(json.dumps(cmds), encoding="utf-8")

env = dict(os.environ)
env["STUDIO_TARGET"] = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"
res = subprocess.run([sys.executable, str(PROJ / "StudioMCP-Curated.py"), str(cmd_file)], cwd=str(PROJ), env=env, capture_output=True, text=True)
(V4 / "search_props.log").write_text(res.stdout + "\n" + res.stderr, encoding="utf-8")

for line in res.stdout.splitlines():
    if line.startswith('{"tool": "search_asset"'):
        d = json.loads(line)
        txt = json.loads(d["result"]["content"][0]["text"])
        print("===", txt.get("query"), "===")
        for r in txt.get("results", [])[:4]:
            print(" ", r.get("assetId"), "| free=", r.get("isFree"), "| src=", r.get("source"), "|", r.get("name"))
