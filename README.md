# josemoralesarilla.com

The source of [josemoralesarilla.com](https://josemoralesarilla.com), the academic website of
Jose Morales-Arilla. The site is a single page built with [Hugo](https://gohugo.io/) and deployed
by Netlify from `main`.

[![The home page of josemoralesarilla.com](./preview.png)](https://josemoralesarilla.com)

## Where things are

| To change | Edit |
|---|---|
| Papers, work in progress, abstracts, links under a paper, a paper's award | `data/research.yaml` |
| Policy reports and data tools | `data/policy.yaml` |
| Honors, awards and fellowships | `data/awards.yaml` |
| Courses and the teaching award | `data/teaching.yaml` |
| Opinion articles and interviews (grouped by topic) | `data/media.yaml` |
| Bio, interests, education, contact, links, the "Recent" strip | `data/profile.yaml` |
| The CV behind the CV button | `static/uploads/resume.pdf` |
| Topics (names, colors) and the research maps' links | `data/research_map.yaml`, then rebuild the maps (see below) |
| Page structure | `layouts/index.html` and `layouts/partials/site/` |
| Look | `assets/css/site.css` |

Each data file starts with a short comment. To add an entry, copy one next to it and change
its values; entries appear on the page in the order they have in the file.

To preview locally, use Hugo extended 0.97.3 (the version in `netlify.toml`) and run `hugo server`.

Every paper and report has a `map:` tag with its topic. The topics are the filter buttons of the
Research and Policy sections and the bubbles of the research maps: one map at the top of each of
the two sections, and both together at `/research-map/`. The maps' drawings are generated files:
after adding an entry or changing a title, abstract, status or `map:` tag, or anything in
`data/research_map.yaml`, run `python3 tools/research-map/make_map.py` and commit what it writes
(`assets/js/research-map.js`, `assets/js/research-map-sections.js`,
`data/research_map_sizes.yaml`) too. `tools/research-map/README.md` has the details.

The Wowchemy modules are still imported in `config/_default/config.yaml` for the Netlify
headers and the `/admin/` page; the home page no longer uses the Wowchemy widgets.

## Credits

The repository started from the [Hugo Academic](https://github.com/wowchemy/starter-hugo-academic)
template by Wowchemy, whose MIT license is in `LICENSE.md`.
