<!-- AI workflow template: 1.1.1 -->

# Development instructions

This repository ships a single browser userscript. Edit `feliratok.user.js` for script behavior and embedded CSS, `README.md` for installation and usage, and `images/` for documentation assets. The script runs directly in a userscript manager with standard browser APIs. There is no build or package installation step.

Write source comments and developer-facing text in English. Write canonical development documentation in English and communicate with the maintainer in Hungarian. Preserve the existing Hungarian README and site localization. Keep the script's established name, namespace, and site scope unless the user approves a change.

## Session Initialization

- Read PROJECT_STATE.md at session start; use the repository as the source of truth, not assumed conversation history.
- Verify the active Git branch and working tree before changes; follow branch-specific rules.
- Report discrepancies between documentation and implementation instead of silently resolving them.

## Execution Efficiency

- Inspect only relevant files; avoid redundant reads, tool calls, and repository-wide analysis.
- Keep changes minimal and scoped; reuse existing patterns. Avoid unsolicited refactors, dependencies, and features.
- Run targeted validation; never skip required checks to save tokens. Keep updates concise.

## Model and Reasoning Recommendations

- Assess complexity before implementation. Recommend a lighter model or lower reasoning for routine tasks, or escalation for complex work; briefly justify recommendations when useful.
- Pause and report blockers after repeated failures instead of making speculative changes.
- Never claim unconfirmed model switches or invent token, quota, or context statistics.

## Session Lifecycle and Completion

- Continue related work; flag stale or conflicting context. Recommend a fresh session for unrelated objectives or unreliable context, not length alone.
- End each implementation task with a concise status, changed files, validation, limitations, and next-step model/reasoning recommendation if useful.
- Include one session recommendation: CONTINUE (related work remains), NEW SESSION (fresh context needed), or CLOSE (objective complete).
- Preserve necessary handoff state. Session closure never authorizes release.

## Testing and Release Workflow

- Before pushing a build for user testing through an existing version-based update mechanism, increment its version according to project conventions so installed copies detect the update. Documentation-only changes must not bump application versions; this does not authorize a stable release.
- For projects with an established testing and main branch workflow, implement, validate, commit, and push development changes to testing first. If the active branch is not the designated development branch, report this and request permission before switching.
- After pushing to testing, report the commit, validation results, any unverified behavior, and the simplest existing way for the user to test the change. Stop and wait for release approval.
- Do not publish to main, deploy to production, or create a stable release without explicit approval for the completed change. A development request alone is not release approval.
- A clear approval such as "mehet" after the testing handoff is sufficient to release the pending change when its meaning is unambiguous. Manual user testing is optional; do not claim it occurred unless confirmed.
- After approval, follow the existing project-specific release, versioning, changelog, and branch synchronization rules. Preserve unrelated experimental changes on testing and independent branches.
- Do not introduce beta versioning, new branches, CI/CD workflows, or additional testing infrastructure without explicit approval. Use existing project-specific testing methods and report their limitations.
- For projects without a testing branch, follow the established project workflow; do not create branches automatically.
- This repository currently publishes from `main`. Its raw userscript is both the install and update target. Preserve unrelated changes, stage only in-scope files, and use ordinary pushes.
- Run `node --check feliratok.user.js` for script changes. Use Chromium on the live results page for targeted behavior or layout checks when the site is reachable. Check the behavior through the normal userscript entry point when possible and report the scope of validation.
- The userscript header holds the shipped version. Treat a version bump as part of an approved script release. Documentation-only commits leave the userscript version untouched.

## Documentation Maintenance

- Update PROJECT_STATE.md for significant decisions, milestones, unresolved issues, and handoffs; change AGENTS.md only for permanent rules.
- Keep both concise and current. Remove obsolete or duplicate material; never store secrets, sensitive personal information, or a chronological log.

## Cross-AI Compatibility

- AGENTS.md and PROJECT_STATE.md are canonical and provider-independent; support manual initialization.
- Do not create or maintain separate AI-specific memory or instruction files without explicit approval; if required, use a minimal reference without duplicating content.
- Preserve existing AI-specific files and report conflicting instructions; avoid provider-specific documentation dependencies.
