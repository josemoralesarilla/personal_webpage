# josemoralesarilla.com

The site is a single page built with [Hugo](https://gohugo.io/) and deployed by Netlify from `main`.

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
headers and the `/admin/` page; the home page no longer uses the Wowchemy widgets. The rest of
this file is the original template's README.

---

# [Hugo Academic Theme](https://github.com/wowchemy/starter-hugo-academic)

[![Screenshot](./preview.png)](https://wowchemy.com/hugo-themes/)

The Hugo **Academic Resumé Template** empowers you to easily create your job-winning online resumé, showcase your academic publications, and create online courses or knowledge bases to grow your audience.

[![Get Started](https://img.shields.io/badge/-Get%20started-ff4655?style=for-the-badge)](https://wowchemy.com/hugo-themes/)
[![Discord](https://img.shields.io/discord/722225264733716590?style=for-the-badge)](https://discord.com/channels/722225264733716590/742892432458252370/742895548159492138)  
[![Twitter Follow](https://img.shields.io/twitter/follow/wowchemy?label=Follow%20on%20Twitter)](https://twitter.com/wowchemy)

️**Trusted by 250,000+ researchers, educators, and students.** Highly customizable via the integrated **no-code, widget-based Wowchemy page builder**, making every site truly personalized ⭐⭐⭐⭐⭐

Easily write technical content with plain text Markdown, LaTeX math, diagrams, RMarkdown, or Jupyter, and import publications from BibTeX.

[Check out the latest demo](https://academic-demo.netlify.app/) of what you'll get in less than 10 minutes, or [get inspired by our academics and research groups](https://wowchemy.com/creators/).

The integrated [**Wowchemy**](https://wowchemy.com) website builder and CMS makes it easy to create a beautiful website for free. Edit your site in the CMS (or your favorite editor), generate it with [Hugo](https://github.com/gohugoio/hugo), and deploy with GitHub or Netlify. Customize anything on your site with widgets, light/dark themes, and language packs.

- 👉 [**Get Started**](https://wowchemy.com/hugo-themes/)
- 📚 [View the **documentation**](https://wowchemy.com/docs/)
- 💬 [Chat with the **Wowchemy research community**](https://discord.gg/z8wNYzb) or [**Hugo community**](https://discourse.gohugo.io)
- 🐦 Twitter: [@wowchemy](https://twitter.com/wowchemy) [@GeorgeCushen](https://twitter.com/GeorgeCushen) [#MadeWithWowchemy](https://twitter.com/search?q=%23MadeWithWowchemy&src=typed_query)
- ⬇️ **Automatically import your publications from BibTeX** with the [Hugo Academic CLI](https://github.com/wowchemy/hugo-academic-cli)
- 💡 [Suggest an improvement](https://github.com/wowchemy/wowchemy-hugo-themes/issues)
- ⬆️ **Updating?** View the [Update Guide](https://wowchemy.com/docs/hugo-tutorials/update/) and [Release Notes](https://github.com/wowchemy/wowchemy-hugo-themes/releases)

## We ask you, humbly, to support this open source movement

Today we ask you to defend the open source independence of the Wowchemy website builder and themes 🐧

We're an open source movement that depends on your support to stay online and thriving, but 99.9% of our creators don't give; they simply look the other way.

### [❤️ Click here to become a GitHub Sponsor, unlocking awesome perks such as _exclusive academic templates and widgets_](https://github.com/sponsors/gcushen)

<p align="center"><a href="https://wowchemy.com/templates/" target="_blank" rel="noopener"><img src="https://wowchemy.com/uploads/readmes/academic_logo_200px.png" alt="Hugo Academic Theme for Wowchemy Website Builder"></a></p>

## Demo image credits

- [Open book](https://unsplash.com/photos/J4kK8b9Fgj8)
- [Course](https://unsplash.com/photos/JKUTrJ4vK00)

## Latest news

<!--START_SECTION:news-->

- [Easily make an academic CV website to get more cites and grow your audience 🚀](https://wowchemy.com/blog/easily-make-academic-website/)
- [What&#39;s new in v5.2?](https://wowchemy.com/blog/whats-new-in-v5.2/)
- [What&#39;s new in v5.1?](https://wowchemy.com/blog/whats-new-in-v5.1/)
- [Version 5.0 (February 2021)](https://wowchemy.com/blog/version-5.0-february-2021/)
- [Version 5.0 Beta 3 (February 2021)](https://wowchemy.com/blog/version-5.0-beta-3-february-2021/)
<!--END_SECTION:news-->
