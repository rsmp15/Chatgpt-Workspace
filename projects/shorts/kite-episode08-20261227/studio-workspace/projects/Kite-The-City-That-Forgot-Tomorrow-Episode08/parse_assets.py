import json, pathlib

p = pathlib.Path(__file__).parent / "search-assets.log"
txt = p.read_bytes().decode("utf-16", errors="ignore")
for line in txt.splitlines():
    s = line.strip()
    if not s.startswith("{"):
        continue
    row = json.loads(s)
    if row.get("tool") == "search_asset":
        data = json.loads(row["result"]["content"][0]["text"])
        print(f"\n=== {data.get('query')} ({data.get('resultCount')} results) ===")
        for a in data.get("results", []):
            print(f"  ID={a.get('assetId')} | free={a.get('isFree')} | type={a.get('assetType')} | {a.get('name')}")
