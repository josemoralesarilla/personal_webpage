# Working on this repository

This is the source of josemoralesarilla.com: one page built with Hugo and deployed by Netlify from
`main`, plus the research map at `/research-map/`. The README says where each part of the page is
edited and how the maps are built. This file holds the working rules that the code does not show.

## Nothing goes live without Jose's say

- Work on a branch. Show the result first (screenshots, or a single-file HTML preview of the built
  page) and wait for a go-ahead for that change. An earlier go-ahead does not cover the next change.
- Route to live: a pull request into `main`, squash-merged once Netlify's `deploy-preview` status is
  green. Then check that the live site matches the build that was tested.
- Jose also edits the repository by hand. Look at `git log origin/main` before starting.

## The CV and the site change together

- The CV is not in this repository. It is in the Overleaf project "JR Resume", file `/CV_v2.tex`
  (compile with that file as the main document; `/CV.tex` is the old format, kept but not used).
- The site serves a copy at `static/uploads/resume.pdf`. After a change to the CV, compile it on
  Overleaf, download that PDF and replace the copy. Check page breaks on Overleaf's own PDF.
- A change to one usually belongs in the other too: a paper's status, title, venue, year or
  coauthors, a new report, an award, a course. The CV is the fuller record; talks and positions are
  not on the site.

A status change, for example, touches four places: the entry in `data/research.yaml` (status, venue,
year, and its group), the entry on the CV, the maps (rebuilt), and `static/uploads/resume.pdf`.

## How entries are written

- Not yet published: "Accepted" in place of the year, on the CV and the site. This covers accepted
  articles and books in press.
- Titles: the title of the latest published version. For a policy working paper, the title on the
  paper itself.
- Year: the formal publication year. For an article that appeared online first, the year of its
  issue; an article that is online only keeps the online year until it has an issue.
- Journals: the formal title ("Scientific Data").
- Work in progress: titles only, no coauthors.
- Teaching case studies go under "Book chapters, conference papers and teaching case studies".
- A report without a public link is listed without `url`.

## Media

- Opinion articles and interviews are grouped by topic in `data/media.yaml`. A new piece joins its
  group; a new topic gets a new group.
- A piece without a title of its own gets a short description of what it is about.
- No media links in a paper's abstract or among its links. A paper with related media links to its
  group in the media section instead. The one exception is the Faculti interview on the Journal of
  International Economics paper.

## Topics and maps

- Every paper and report needs a `map:` tag (a key and one of the six topics in
  `data/research_map.yaml`). Without it the entry has no topic and no mark on the maps.
- The maps are generated files and Netlify does not rebuild them. After a change to a title,
  abstract, status or `map:` tag, or to `data/research_map.yaml`, run
  `python3 tools/research-map/make_map.py` and commit the three files it writes with the change.

## Building and checking

- Netlify builds with Hugo extended 0.97.3 (`netlify.toml`). Use the same version. If `hugo` is not
  installed, take the `hugo_extended_0.97.3_Linux-64bit.tar.gz` release from the Hugo repository on
  GitHub.
- To compare with the live site, build with `hugo --gc --minify -b https://josemoralesarilla.com`
  (no slash at the end).
- Check the page in a browser at desktop and phone widths: no console errors, no sideways scroll,
  the topic buttons, the jumps from a map to its list and back, and the page without JavaScript.
  Check touch as well: on a touch screen the first tap on a mark opens a card, and the second tap
  or the card's button goes to the entry.
- Jose opens previews in the Claude app, often on a phone, where a page runs inside a sandboxed
  frame. Before sending an HTML preview, load it in an `iframe` with `sandbox="allow-scripts"` and
  `srcdoc`, and look for page errors there.

## Look

The site follows the CV: navy accent, Source Serif 4 and Source Sans 3, hairline rules, a label
column beside the content. New parts use the variables at the top of `assets/css/site.css`.

## Left in place on purpose

The `/admin/` page and the Wowchemy module imports are from the old template. Jose asked to keep
them for reference.
