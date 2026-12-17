"""One-off: export icons (SVG) and image fills from Figma into public/. Needs ~/.figma-token."""
import json, pathlib, re, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT.parent / "design-data"
KEY = "YdyFaMZAga19l4V4gWkBpF"
TOKEN = (pathlib.Path.home() / ".figma-token").read_text().strip()

def walk(n):
    yield n
    for c in n.get("children", []):
        yield from walk(c)

def api(path):
    req = urllib.request.Request(f"https://api.figma.com/v1/{path}", headers={"X-Figma-Token": TOKEN})
    with urllib.request.urlopen(req, timeout=300) as res:
        return json.load(res)

def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower().replace("icon/", "")).strip("-")

def save(url, target):
    if url and url.startswith("https://"):
        target.parent.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(url, target)

doc = json.loads((DATA / "file.json").read_text())["document"]
icons, refs = {}, {}
for n in walk(doc):
    name = n.get("name", "")
    box = n.get("absoluteBoundingBox") or {}
    small = 0 < box.get("width", 0) <= 24 and 0 < box.get("height", 0) <= 24
    if n["type"] == "INSTANCE" and small and (name.startswith("Icon/") or name == "Social Icons"):
        key = slug(name)
        if name == "Social Icons":
            key = "apple" if len(n.get("children", [])) == 1 and n["children"][0]["type"] == "VECTOR" else "google"
        icons.setdefault(key, n["id"])
    for paint in n.get("fills", []):
        if paint.get("type") == "IMAGE":
            refs.setdefault(paint["imageRef"], []).append(f'{n["id"]} {name[:40]}')

ids = ",".join(icons.values())
urls = api(f"images/{KEY}?ids={ids}&format=svg")["images"]
for key, node_id in icons.items():
    save(urls.get(node_id), ROOT / "public/icons" / f"{key}.svg")
print("icons:", " ".join(sorted(icons)))

fills = api(f"files/{KEY}/images")["meta"]["images"]
for ref, users in refs.items():
    save(fills.get(ref), DATA / "fills" / ref)
    print(ref[:10], len(users), users[0])
