# Project state

## Remote checkpoint and verification

- Workflow: 1.2.1; remote ref: `refs/heads/main`. This documentation migration does not change implementation or acceptance status. Existing branch-specific status and pending work remain authoritative. Resume an explicit EXIT handoff on its recorded branch; defaults apply only to fresh tasks. Do not treat the latest tip alone as proof of a prior EXIT checkpoint.

- Repository: `hajosattila/feliratok-eu-refreshed`; checkpoint branch: `main`.
- Verified pre-state-update checkpoint: `5436a86cb37838670cfde889e38e9901005560c6`. Verify live ref and ancestry before resuming; the subsequent state-only commit extends this checkpoint.
- Application version verified in the pre-migration remote source: `1.13.2`. No application changes, version bump, release, or acceptance decision are part of this migration.
- Existing acceptance, pending work, and historical checks remain as documented below. This migration verifies repository metadata and documentation diffs only; no new application runtime, build, external sync, or deployment validation was performed.

Feliratok.eu Refreshed is a browser userscript for the subtitle results on Feliratok.eu. The repository has one branch, `main`, and its raw `feliratok.user.js` serves version `1.13.2` for installation and updates. Follow `AGENTS.md` before releasing another version.

## Published behavior

- `feliratok.user.js` contains the userscript metadata, DOM enhancements, and CSS. `watchDetails` coordinates native details, poster placement, and layout. `extractReleases` and `formatSeriesTitle` handle title text.
- The script automatically opens native result panels within one initial viewport height of the visible area, spacing automatic opens by 125 ms. Manual toggling remains available. The original title leads, followed by the muted local title. Preserve the title year when present and format episodes, ranges, and season packs as documented in `README.md`. The separator and series suffix use regular weight beside the bold original title and year.
- Open results with a loaded poster use a 112 px cover, compact metadata, and 22 px database icons aligned with the cover bottom. The release preview uses only the available space above those links, with the full text available on hover.
- `README.md` contains installation and usage instructions. Its screenshot is `images/fokep.png`.

## Known limitations

- Initial Chromium verification covered title formatting, poster width, metadata spacing, button alignment, and manual toggling. Other browser and userscript-manager combinations have no recorded verification.
- The script relies on the site's current DOM and native detail-loading behavior.
- The GitHub About description and website are empty. The previous authenticated metadata update returned HTTP 403.
