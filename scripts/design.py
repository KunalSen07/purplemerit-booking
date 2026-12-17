"""Print a compact layout/style tree of one Figma frame from the saved file.
Usage: python3 -I scripts/design.py <node-id> [max-depth]"""
import json, sys, pathlib

FILE = pathlib.Path(__file__).resolve().parents[2] / "design-data" / "file.json"

def color(paints):
    for p in paints or []:
        if p.get("visible", True) is False:
            continue
        if p["type"] != "SOLID":
            return p["type"]
        c = p["color"]
        alpha = p.get("opacity", c.get("a", 1))
        hex_ = "#%02x%02x%02x" % tuple(round(c[k] * 255) for k in "rgb")
        return hex_ if alpha >= 0.99 else f"{hex_}/{alpha:.2f}"

def describe(n, origin):
    b = n.get("absoluteBoundingBox") or {}
    out = [n["type"][:4], n["name"][:24], "%d,%d %dx%d" % (
        b.get("x", 0) - origin[0], b.get("y", 0) - origin[1], b.get("width", 0), b.get("height", 0))]
    if fill := color(n.get("fills")):
        out.append(f"fill={fill}")
    if stroke := color(n.get("strokes")):
        out.append(f"border={stroke}@{n.get('strokeWeight')}")
    if r := n.get("cornerRadius"):
        out.append(f"r={r:g}")
    if n.get("layoutMode") not in (None, "NONE"):
        pad = [round(n.get(k, 0)) for k in ("paddingTop", "paddingRight", "paddingBottom", "paddingLeft")]
        out.append(f"{n['layoutMode'][0]} gap={n.get('itemSpacing', 0):g} pad={pad}")
    if n["type"] == "TEXT":
        s = n["style"]
        out.append(f"'{n['characters'][:70]}' {s['fontFamily']} {s['fontWeight']} {s['fontSize']:g}/{s.get('lineHeightPx', 0):.0f}")
        if s.get("letterSpacing"):
            out.append(f"ls={s['letterSpacing']:.2f}")
    for e in n.get("effects", []):
        if e.get("visible", True) and e["type"] == "DROP_SHADOW":
            o, c = e.get("offset", {}), e["color"]
            out.append(f"shadow={o.get('x', 0):g},{o.get('y', 0):g},{e['radius']:g},{c['a']:.2f}")
        elif e.get("visible", True):
            out.append(f"{e['type']}={e.get('radius')}")
    return " ".join(out)

def find(n, node_id):
    if n["id"] == node_id:
        return n
    for c in n.get("children", []):
        if hit := find(c, node_id):
            return hit

def show(n, origin, depth, limit):
    if n.get("visible", True) is False:
        return
    print(" " * depth + describe(n, origin))
    if depth < limit and n["type"] not in ("VECTOR", "BOOLEAN_OPERATION") and not n["name"].startswith("Icon/"):
        for c in n.get("children", []):
            show(c, origin, depth + 1, limit)

if __name__ == "__main__":
    root = find(json.loads(FILE.read_text())["document"], sys.argv[1])
    box = root["absoluteBoundingBox"]
    show(root, (box["x"], box["y"]), 0, int(sys.argv[2]) if len(sys.argv) > 2 else 7)
