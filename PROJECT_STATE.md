# Project state

Feliratok.eu Refreshed is a browser userscript for the subtitle results on Feliratok.eu. The repository has one branch, `main`, and its raw `feliratok.user.js` serves version `1.13.0` for installation and updates. The published script comes from commit `816a952`. Follow `AGENTS.md` before releasing another version.

## Published behavior

- `feliratok.user.js` contains the userscript metadata, DOM enhancements, and CSS. `watchDetails` coordinates native details, poster placement, and layout. `extractReleases` and `formatSeriesTitle` handle title text.
- The script opens native result panels in 125 ms increments and preserves manual toggling. The original title leads, followed by the muted local title. Preserve the title year when present and format episodes, ranges, and season packs as documented in `README.md`.
- Open results with a loaded poster use a 112 px cover, compact metadata, and 22 px database icons aligned with the cover bottom. The release preview uses only the available space above those links, with the full text available on hover.
- `README.md` contains installation and usage instructions. Its screenshot is `images/fokep.png`.

## Pending change

- The series title typography change exists as an uncommitted edit to `feliratok.user.js` in the previous checkout. There is no testing branch, testing commit, or release approval. A fresh clone will have the published typography.
- To resume from a fresh clone, add a small rendering helper used by both the season-pack and episode paths of `formatSeriesTitle`. Render the title and year as plain text in the existing title element and put the complete suffix, including the separator, in a `span.vm-series-suffix` with `font-weight: 400`. Preserve the existing title weight and episode parsing. The expected suffixes include ` - S03E02`, ` - (Season 1)`, and ` - S01E01-07`.
- The local change passed `node --check feliratok.user.js` and targeted checks for emitted text and the suffix styling. Live browser verification of this typography change is pending. Reuse an existing local diff when available, verify the rendered weights on the results page, and report the result before requesting release approval.

## Known limitations

- Initial Chromium verification covered title formatting, poster width, metadata spacing, button alignment, and manual toggling. Other browser and userscript-manager combinations have no recorded verification.
- The script relies on the site's current DOM and native detail-loading behavior.
- The GitHub About description and website are empty. The previous authenticated metadata update returned HTTP 403.
