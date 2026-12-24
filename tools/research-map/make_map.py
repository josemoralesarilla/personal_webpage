#!/usr/bin/env python3
"""Build the site's research map from its data files.

    pip install pyyaml
    python3 tools/research-map/make_map.py

Reads data/research.yaml and data/policy.yaml (every entry with a `map:` tag) and
data/research_map.yaml (themes, the entries listed under `more:`, hand-made links), and writes
assets/js/research-map.js, the one file the /research-map/ page loads. Commit that file with the
data change: the site's host only runs Hugo, so the map is not rebuilt there.

    python3 tools/research-map/make_map.py --layout network     # try another look
    python3 tools/research-map/make_map.py --out /tmp/map       # write somewhere else, with a plain page

The drawing itself is build.py and src/, adapted from https://github.com/xuyiqing/research-map.
"""
import argparse
import sys
import tempfile
from pathlib import Path

try:
    import yaml
except ImportError:
    sys.exit("make_map.py needs PyYAML: pip install pyyaml")

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
sys.dont_write_bytecode = True  # no __pycache__ folder in the repository
import build as rmap  # noqa: E402

# the stage of a research entry comes from the group it is listed in, unless its status says otherwise
GROUP_STAGE = {"publications": "published", "chapters": "published",
               "revise-and-resubmit": "revise and resubmit", "working-papers": "working"}


def fail(msg):
    sys.exit("make_map: " + msg)


def read(name):
    path = ROOT / "data" / name
    try:
        return yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    except FileNotFoundError:
        fail(f"data/{name}: file not found")
    except yaml.YAMLError as e:
        fail(f"data/{name}: this is not valid YAML: {e}")


def entry(tag, where, **fields):
    """One work for the map; tag is the entry's `map:` value."""
    if not isinstance(tag, dict) or not tag.get("key") or not tag.get("theme"):
        fail(f"{where}: its map tag needs key and theme, like map: {{key: my-paper, theme: trade}}")
    out = dict(key=str(tag["key"]), theme=str(tag["theme"]), where=tag.get("where") or [], go=tag.get("go"), **fields)
    if tag.get("year"):
        out["year"] = tag["year"]
    return {k: v for k, v in out.items() if v not in (None, "", [])}


def collect():
    works = []
    for g in read("research.yaml").get("groups") or []:
        for it in g.get("items") or []:
            if "map" not in it:
                continue
            status = str(it.get("status") or "").strip() or GROUP_STAGE.get(g.get("id"), "published")
            works.append(entry(it["map"], f"data/research.yaml, '{it.get('title')}'", title=it.get("title"), kind="research",
                               status=status, year=it.get("year"), venue=it.get("venue"), url=it.get("url"),
                               coauthors=it.get("coauthors"), abstract=it.get("abstract"), links=it.get("links")))
    for it in read("policy.yaml").get("reports") or []:
        if "map" not in it:
            continue
        works.append(entry(it["map"], f"data/policy.yaml, '{it.get('title')}'", title=it.get("title"), kind="policy",
                           status=it.get("status") or "published", year=it.get("year"), date=it.get("date"),
                           venue=it.get("publisher"), url=it.get("url"), coauthors=it.get("coauthors"), links=it.get("links")))
    conf = read("research_map.yaml")
    for it in conf.get("more") or []:
        works.append(entry(it, f"data/research_map.yaml, more: '{it.get('title')}'", title=it.get("title"),
                           kind=it.get("kind") or "research", status=it.get("stage") or "published", year=it.get("year"),
                           date=it.get("date"), venue=it.get("publisher") or it.get("venue"), url=it.get("url"),
                           coauthors=it.get("coauthors"), abstract=it.get("abstract"), links=it.get("links")))
    return works, conf


def main():
    ap = argparse.ArgumentParser(description="Build the site's research map from its data files.")
    ap.add_argument("--layout", choices=["bubbles", "network", "overlap"], help="override layout: in data/research_map.yaml")
    ap.add_argument("--out", help="write research-map.js and a plain index.html to this folder instead of assets/js/")
    args = ap.parse_args()

    works, conf = collect()
    themes = conf.get("themes") or []
    ids = [str(t.get("id")) for t in themes]
    unknown = sorted({w["theme"] for w in works} - set(ids))
    if unknown:
        fail(f"these theme ids are used in a map tag but are not in data/research_map.yaml: {', '.join(unknown)}")
    name = read("profile.yaml").get("name") or ""
    papers = dict(name=name, title=f"{name}: {str(conf.get('title') or 'Research map').lower()}",
                  intro=conf.get("intro") or "", papers=[{k: v for k, v in w.items() if k != "theme"} for w in works])
    links = conf.get("links") or {}
    tdoc = dict(layout=args.layout or conf.get("layout") or "bubbles", timeline=conf.get("timeline") or "switch",
                themes=[dict(name=t["name"], color=t.get("color"), papers=[w["key"] for w in works if w["theme"] == str(t["id"])])
                        for t in themes],
                add=links.get("add") or [], cut=links.get("cut") or [], ignore_words=conf.get("ignore_words") or [])
    if conf.get("where"):
        tdoc["where"] = conf["where"]

    with tempfile.TemporaryDirectory() as tmp:
        pp, tp, od = Path(tmp) / "papers.yaml", Path(tmp) / "themes.yaml", Path(tmp) / "site"
        pp.write_text(yaml.safe_dump(papers, allow_unicode=True, sort_keys=False), encoding="utf-8")
        tp.write_text(yaml.safe_dump(tdoc, allow_unicode=True, sort_keys=False), encoding="utf-8")
        rmap.build(pp, tp, od)
        js = (od / "research-map.js").read_text(encoding="utf-8")
        if args.out:
            out = Path(args.out)
            out.mkdir(parents=True, exist_ok=True)
            (out / "research-map.js").write_text(js, encoding="utf-8")
            (out / "index.html").write_text((od / "index.html").read_text(encoding="utf-8"), encoding="utf-8")
            print(f"wrote {out / 'research-map.js'} and {out / 'index.html'}")
        else:
            dst = ROOT / "assets" / "js" / "research-map.js"
            dst.write_text(js, encoding="utf-8")
            print(f"wrote {dst.relative_to(ROOT)}")
    by = {}
    for w in works:
        s = rmap.stage_of(w)
        k = "policy report" if w["kind"] == "policy" else {"published": "published", "accepted": "published", "rr": "revise and resubmit",
                                                             "working": "working paper", "progress": "in progress"}[s]
        by[k] = by.get(k, 0) + 1
    print(", ".join(f"{n} {k}" for k, n in by.items()))


if __name__ == "__main__":
    main()
