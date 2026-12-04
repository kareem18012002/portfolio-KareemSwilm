# AGENTS.md

## Project
Personal portfolio website (Angular, standalone components, TypeScript, SCSS).
The design is defined in `SPEC.md`. Read it before any design task. Tokens live in the single tokens file (see SPEC.md).

## Commands
- Install: `npm ci`
- Dev server: `npx ng serve`
- Build: `npx ng build` and `npx ng build --configuration production`
- Lint: `npx ng lint`
- Tests: `npx ng test --watch=false`

## Rules (always)
- Content is immutable: never change texts, projects, links, images, dates, skills, section order, or route names. Never edit the files listed under PROTECTED FILES in SPEC.md.
- Work on a feature branch (never directly on `main`). Make local commits after each completed step.
- NEVER run `git push` or `git merge`, and never delete branches, unless I explicitly ask in that message.
- Never put secrets, tokens, or passwords in any file or in your replies.
- Do not add dependencies without asking (font packages are the only pre-approved exception).
- Keep changes minimal and match the existing code style. No unrelated refactors.
- Colors, fonts, spacing and radii come only from the tokens file. No hardcoded hex or px values in component styles.

## Workflow
1. For non-trivial tasks: ask questions first if anything is unclear, then write a short plan (no code) and wait for my approval.
2. Do one phase at a time.
3. Before saying "done", run build and lint and show the actual results. Do not claim success for things you did not run.
4. For visual changes, take screenshots (360 / 768 / 1440 px) and critique them like a professional designer before reporting.
5. Final report in 5-8 lines: what changed, evidence, what you did not verify.

## Do not read or scan
`node_modules/`, `dist/`, `.angular/`, `coverage/`, `.git/`, lock files (unless needed). Prefer opening the specific files I name.

## Communication
Reply in Egyptian Arabic, short and direct. Keep code, comments, identifiers and commit messages in English.