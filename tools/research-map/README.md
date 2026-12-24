# Research map

Builds the interactive map on the site's `/research-map/` page.

    pip install pyyaml
    python3 tools/research-map/make_map.py

This reads `data/research.yaml`, `data/policy.yaml` and `data/research_map.yaml` and writes
`assets/js/research-map.js`. Commit that file together with the data change: the site's host
only runs Hugo, so the map is not rebuilt there. (The list under the map is rendered by Hugo
from the same data files and needs no rebuild.)

To try a change without touching the site, write the map and a plain page somewhere else:

    python3 tools/research-map/make_map.py --out /tmp/map
    python3 tools/research-map/make_map.py --out /tmp/map --layout network

## What goes on the map

- Every entry in `data/research.yaml` and every report in `data/policy.yaml` with a `map:` tag:
  `map: {key: my-paper, theme: trade, where: [Mexico]}`. `key` is a short id, `theme` is an id from
  `data/research_map.yaml`, `where` lists the places the work is about.
- The entries under `more:` in `data/research_map.yaml` (work in progress, and reports that are on
  the CV but not in the site's lists).

A work's stage comes from where it is listed: Publications and chapters are published (or accepted,
when the entry says `status: "Accepted"`), then revise and resubmit, working papers, and work in
progress. A report with `status: "Draft"` is drawn as in progress.

Themes, their colors, the Where buttons and hand-made corrections to the links are all in
`data/research_map.yaml`.

## Where the code comes from

`build.py` and `src/` are adapted from [research-map](https://github.com/xuyiqing/research-map)
1.1.0 by Yiqing Xu, under the MIT license in `LICENSE`. The local changes are marked `local:` in
the code:

- a mark's shape says what a work is (circle: research; square: policy report) and its fill says
  where it stands (solid: published or accepted; ring with a dot: revise and resubmit; hollow:
  working paper; dashed: in progress);
- the key under the map is a row of buttons that show one kind of mark at a time, and works with
  the Where buttons;
- the timeline ends in columns for what is not yet published (Accepted, Working papers, In progress);
- the card shows coauthors, the stage or venue, and the entry's links;
- the site's colors and typefaces.
