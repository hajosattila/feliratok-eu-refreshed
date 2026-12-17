# Project state

Feliratok.eu Refreshed is a browser userscript for the subtitle results on Feliratok.eu. The active branch is `main`. It serves version `1.13.0` directly from `feliratok.user.js`. The initial publication is commit `816a952`. Commit `4eef4a0` added GitHub funding metadata.

## Components and current behavior

- `feliratok.user.js` contains the userscript metadata, DOM enhancements, and CSS. `watchDetails` coordinates native details, poster placement, and layout. `extractReleases` and `formatSeriesTitle` handle title text.
- The script opens native result panels in 125 ms increments and preserves manual toggling. The original title leads, followed by the muted local title. Preserve the title year when present and format episodes, ranges, and season packs as documented in `README.md`.
- On open results with a loaded poster, the layout uses a 112 px cover, compact metadata, and 22 px database icons aligned with the cover bottom. The release preview uses only the available space above those links, with the full text available on hover.
- `README.md` holds installation and usage instructions. The screenshot is `images/fokep.png`, licensing is in `LICENSE`, and GitHub funding metadata is in `.github/FUNDING.yml`.

## Verified and outstanding

- Chromium checks before initial publication covered season and episode formatting, poster width, equal metadata row spacing, button alignment, and manual toggling. Script syntax was checked with Node.
- The implementation depends on the site's current DOM and native detail-loading behavior. Equivalent testing in other browsers and userscript managers has not been recorded.
- The repository's GitHub About description and website are empty. The prior authenticated metadata update returned HTTP 403. This is separate from the published README and script.
- There is no recorded pending application change or release awaiting approval. When work resumes, scope it to the next requested change and follow `AGENTS.md`.
