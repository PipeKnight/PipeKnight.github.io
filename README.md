# PipeKnight.github.io

Source of the personal website at <https://pipeknight.github.io/>, in English and Russian.

## Tools

| Tool | Version | Where it is pinned |
| --- | --- | --- |
| [Hugo](https://gohugo.io/) (standard edition, no theme) | 0.170.0 | `.github/workflows/pages.yml` (`HUGO_VERSION`, with the sha256 of the release archive) |
| actions/checkout | v7.0.1 | workflow, by commit SHA |
| actions/configure-pages | v6.0.0 | workflow, by commit SHA |
| actions/upload-pages-artifact | v5.0.0 | workflow, by commit SHA |
| actions/deploy-pages | v5.0.1 | workflow, by commit SHA |

The site has no analytics, no cookies, no trackers and no web fonts. The only stored value is the
chosen light or dark theme, kept in the browser's `localStorage` after the visitor presses the
theme button.

Email and Telegram links are assembled locally after a visitor clicks a reveal button.
This deters simple address harvesters, not bots that execute or inspect JavaScript.
Visitors who disable JavaScript can still use LinkedIn.

## Layout

| Path | Contents |
| --- | --- |
| `content/en/`, `content/ru/` | Pages in each language. A page and its translation share the same path (and `translationKey`) |
| `content/*/blog/` | Blog posts. A post may exist in one language only; the language switch then opens the other language's blog list |
| `content/*/projects/` | Project pages, ordered by `weight` |
| `layouts/` | Templates (`baseof.html`, `home.html`, `section.html`, `page.html`, partials, shortcodes) |
| `assets/css/main.css` | The only stylesheet; light and dark colours are tokens on `:root` |
| `i18n/` | Interface strings in both languages |
| `hugo.toml` | Site settings and the menus of both languages |

English is served at `/`, Russian at `/ru/`.

## Writing

- New post: add `content/en/blog/<slug>.md` and/or `content/ru/blog/<slug>.md` with `title`, `date`
  and the same `translationKey` when both exist.
- `{{</* placeholder */>}} ... {{</* /placeholder */>}}` marks text that still has to be written.
- A project's `site` link shows as "coming soon" until its URL is added to `liveProjectSites` in `hugo.toml`.

## Building locally

```
hugo server            # http://localhost:1313/
hugo build --minify    # output in public/
```

Pushing to `main` builds and deploys the site through GitHub Actions (Pages source: GitHub Actions).

## License

- Content (texts, posts and images): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), full text in `LICENSE-CONTENT`.
  Reuse is welcome with attribution to PipeKnight and a link to the page.
- Code (templates, CSS, scripts, configuration, workflow): [MIT](LICENSE).
- Not covered: third-party material shown on the site, such as the DRIG screenshot, which contains
  content from Race Driver: GRID (2008) owned by its rights holders, and the linked trademarks.
