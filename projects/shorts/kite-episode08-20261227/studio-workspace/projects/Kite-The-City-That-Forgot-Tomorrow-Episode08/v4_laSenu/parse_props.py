import json, pathlib

log = pathlib.Path(__file__).parent / "search_props.log"
for line in log.read_text(encoding="utf-8", errors="ignore").splitlines():
    if '"tool": "search_asset"' in line:
        d = json.loads(line)
        txt = json.loads(d["result"]["content"][0]["text"])
        print("===", txt.get("query"), "===")
        for r in txt.get("results", [])[:4]:
            print(" ", r.get("assetId"), "| free=", r.get("isFree"), "| src=", r.get("source"), "|", r.get("name"))
