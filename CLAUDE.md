# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

- Personal site (Konstantin Volodin): a short intro and a list of projects, deployed to GitHub Pages: https://konstantin-volodin.github.io/
- Astro + Tailwind CSS v4. Pages are static HTML; React is only used by `/valentine`.

## Commands

- `npm run dev` - dev server
- `npm test` - build the site, then check that public URLs and internal links resolve
- `npm run typecheck` - `astro check` (the build does not type-check)
- `npm run cv` - rebuild the CV PDF (needs Docker)
- `npm run build` - production build to `build/`
- CI/CD (`.github/workflows/ci-cd.yml`): `test` and `build` run on every PR and push to `master`; `deploy` publishes to GitHub Pages from `master` only, once both pass

## Code style

- Every change must leave the code easier to read than before.
- Prefer deletion over addition. If a refactor grows a file, question the approach.
- Remove dead code, redundant comments, and unused abstractions immediately.
- Simpler is correct. A smaller diff is usually a better diff.
- Before adding a function, check if the file's primary purpose is still singular. If not, make a new module.
- Commit messages and PR titles: `<one-word-type>: <message>`, all lowercase, e.g. `fix: correct cv typos`. PRs are squash merged, so the PR title becomes the commit on `master`.

## Projects

- One Markdown file per project in `src/content/projects/`; the filename is the URL. The frontmatter schema is in `src/content.config.ts`.
- Every project gets a page at `/projects/<filename>`; the home page lists them beside the intro, latest first by `updated` month (set it when a project gets a new write-up), or else `started`.
- Images sit next to their project, with the same name; Astro resizes and compresses them.
- IRCC projects: only use details that are already public, and no screenshots.

## Architecture

- `src/pages/` - routes; `src/components/Page.astro` - shell (coloured side panel + content) for every page except `/valentine`, which has its own styles (`src/styles/valentine.css`)
- **Colors**: use the tokens in `src/styles/global.css` (`bg-canvas`, `text-content`, `text-muted`, `border-line`, `text-accent`). `.band` and `.panel` override them with the colour of the project's organization (`src/orgs.ts`). They flip in dark mode, so `dark:` is rarely needed.
- **Dark mode**: `dark` class on `<html>`, set before paint by an inline script in `Page.astro`. Follows the system until toggled; saved in `localStorage` (`kv.colorMode`).
- **Keyboard**: `src/keyboard.ts`. Up/down (`k`/`j`) and Enter on the home page; left/right (`h`/`l`) and Escape on project pages.
- **URLs**: `build.format: 'file'` keeps `/valentine` free of a trailing slash. `404.astro` redirects wrong-case URLs, trailing slashes and `/resume.pdf`.
- **Sharing**: `Head.astro` sets the message preview. Projects use their image, other pages `public/og.png`. `/valentine` is hidden from search engines and left out of `sitemap.xml.ts`; keep it that way.

## Resume / CV (LaTeX)

- Source in `cv/`: `cv.tex` inputs `sections/*.tex`, styled by `TLCresume.sty`.
- `npm run cv` builds it with Docker and writes the served PDF, `public/cv.pdf`. Commit both.
