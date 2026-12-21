# Scormly

A local-first, block-based course builder that
exports to **SCORM 1.2 / 2004** and **cmi5**. It runs entirely client-side, with
no backend. A project lives in a folder on disk (**File System Access API**), in
the browser's own storage (**OPFS**), or only in the current tab, and can be
saved / opened as a project **.zip**. Packages are generated in the browser
(JSZip).

See the technical spec (Version 2) `.txt` in the repo root for the original
requirements, and [PROGRESS.md](./PROGRESS.md) for the living status and the
extra requirements agreed during development.

## Stack

- **React 18 + TypeScript**: component-based block structure.
- **Vite**: build and dev server (HMR).
- **Tailwind CSS v4**: styling (CSS-first config via `@tailwindcss/vite`, no
  `tailwind.config.js`; theme tokens live in `src/index.css` via `@theme`).
- **Zustand**: global course state (structure, active lesson, selection, and a
  custom undo/redo history).
- **JSZip**: SCORM / cmi5 packages and the project .zip; **dnd-kit**:
  drag-and-drop; **Vitest**: tests (`npx vitest run`).

## Commands

```bash
npm install      # install dependencies
npm run dev      # dev server (http://localhost:5173)
npm run build    # type check (tsc --noEmit) + production build
npm run preview  # local preview of the production build
```

## Structure

```
src/
├── main.tsx                  # React entry point (wraps App in I18nProvider)
├── App.tsx                   # router: landing vs. builder
├── index.css                 # Tailwind + theme tokens + landing animations
├── styles/blocks.css         # learner block design shared with the SCORM player
├── types/course.ts           # data model (discriminated union of blocks)
├── store/courseStore.ts      # Zustand store: CRUD + undo/redo (+ replaceCourse)
├── store/reviewStore.ts      # review comments + the comments panel (not in undo)
├── lib/                      # projects, storage, assets, zip, repair, agent guide
│   ├── projectService.ts     # create / open / save (folder or browser), autosave
│   ├── browserProjects.ts    # projects kept in OPFS (list / open / delete)
│   ├── assets.ts             # media: disk, or in memory without a folder
│   ├── exportProjectZip.ts   # project .zip (project.json + assets + AGENTS.md + user-instructions.md)
│   ├── importProjectZip.ts   # open a .zip; update an existing project or open as new
│   ├── repairCourse.ts       # fix hand / AI-edited project.json on load
│   ├── agentGuide.ts         # AGENTS.md written into every project
│   ├── userInstructions.ts   # user-instructions.md (the author's notes for AI)
│   ├── comments.ts           # comments.json: parse / repair / merge
│   └── projectComments.ts    # comments.json in the project folder (load / save)
├── export/                   # SCORM / cmi5 packaging, pre-export check
├── preview/                  # in-app learner preview (BlockPreview + components)
├── i18n/                     # internationalization (EN/UK/FR/ES)
│   ├── I18nProvider.tsx      # provider + useT / useLang hooks
│   ├── dictionary.ts         # combines all namespaces
│   └── locales/              # one file per namespace (en, uk, fr, es)
├── theme/                    # global project themes
├── blocks/
│   ├── registry.ts           # block metadata, categories, style variants, factory
│   ├── types.ts              # block component contract
│   ├── BlockRenderer.tsx     # type → component dispatcher
│   └── components/           # one editor component per block type
├── hooks/                    # useUndoRedoShortcuts, useRoute, useReveal
└── components/
    ├── Builder.tsx           # the editor shell (route /app)
    ├── landing/Landing.tsx   # SEO marketing landing (default route)
    ├── layout/               # Header, Sidebar, Workspace, Logo
    └── editor/               # BlockShell, AddBlockMenu, ThemePicker, LanguagePicker
```

## Brand

The name is **Scormly**. The logo/brand mark is pink `#EC4899`; the default UI
accent (Rose theme) is the darker pink `#DB2777` so white text on it and
`brand-dark` (`#BE185D`) text on white meet WCAG AA 4.5:1 (Tailwind utilities
`text-brand` / `bg-brand`, shades `brand-light`, `brand-dark`). Every theme must
keep that contrast. The accent is driven by a CSS variable and overridden per
theme. Never hardcode the pink hex in components; use the `*-brand` utilities or
the global button/interactive classes.

## Data model

A course is hierarchical JSON: `Course → Lesson[] → Block[]`. Each block has an
`id`, a `type` (the `BlockType` union), `settings`, and a typed `data`. `Block`
is a discriminated union on `type`, so narrowing gives full type safety. Adding a
new block type = extend the union + add a registry entry (category, optional
`variants` shown in the Add-block menu) + editor, preview and player renderers +
a `BLOCK_DOCS` entry in `src/lib/agentGuide.ts` + a pre-export check where it
makes sense (see [docs/adding-blocks.md](./docs/adding-blocks.md)). Keep the
model declarative and JSON-serializable: it is the basis for `project.json` and
export. Rich text (`html` fields) is a small HTML subset: paragraphs, bold /
italic / underline, lists, links, inline images and tables (`rt-table`, edited
via `components/editor/richTable.ts`); a process step's `html` is inline only.

A `continue` block mid-lesson hides the blocks after it until clicked; a
`restricted` one also waits for the task blocks above it on its page
(`isTaskBlock`). With `newPage` it ends a page instead: the learner sees one
page at a time and Next / Previous move between pages (`lib/lessonPages.ts`;
the player's `pagesOf`, resume key `p`). Keep the player (`continueLocked`),
the preview (`PreviewProgress`) and these rules in sync.

`Course.units` (optional `{ id, title }[]`) groups lessons; a lesson joins one
with `unitId`. `course.lessons` stays the one flat list everything walks, kept
grouped (no unit first, then by unit order) by `normalizeUnits` in
`lib/units.ts` (store actions and `repairCourse` call it). Lists of lessons
(sidebar, menus, cover outline, course outline block) render the groups
(`preview/GroupedLessons`, the player's `groupedList`); a unit heading is its
title. `settings.unitNumbering` / `unitLabel` set the line above a lesson's
title ("Unit 2 · Lesson 1", "Lesson 2.1").

`settings.courseLabel` renames the package in the learner's buttons and
messages ("Start lesson" for a course that is one lesson of a bigger course in
the LMS). The phrases live in one table, `lib/courseWording.ts` (per player
language, the word used only where one typed form fits): the preview reads it
(`useCourseWording`) and an export embeds the finished phrases as
`courseWording` in `course-data.js`, which the player's `t()` prefers.
`settings.lessonLabel` / `lessonsLabel` do the same for a lesson of the course
(one / several: "Part 2 of 5", "Parts"); the editor and preview read the
phrases through `useWordingT`, a `t` that prefers them.

A SCORM package launches `index_lms.html` (`SCORM_LAUNCH_FILE`), a copy of
`index.html`: servers that redirect `.../index.html` to its folder (Frappe /
ERPNext nginx) break the player's relative files. cmi5 launches `index.html`.

The `html` (Widget) block shows a page in a frame: written code, or an upload
unpacked to `assets/html/<folder>/` (`lib/htmlBundle.ts`). Only the entry page
is in the JSON, so exports ship the whole folder (`collectBundleDirs`); the
editor inlines the files into a sandboxed `srcdoc`, the player loads the real
folder. Unless `styles: false`, the frame also gets the **Scormly kit**
(`public/scorm-player/kit.css`, in `@layer scormly-kit`): `sc-*` classes and
`--sc-*` tokens read from the course theme / typography where the frame sits
(`kitTokensCss` in htmlBundle, `kitTokens` in the player; keep them in sync).
`HTML_BLOCK_GUIDE` (agentGuide) is the AI-facing spec for such pages and lists
the kit's classes (`tests/htmlBundle.test.ts` checks they exist).

`Course.theme` (a `ThemeId`) stores the global project theme. `Course.intro` is
the optional cover page shown before the first lesson (it is not a lesson; the
editor selects it with `activeLessonId === INTRO_ID`). Its `blocks` (content
types only, `INTRO_BLOCK_TYPES`) render under the title; block actions reach
them with `lessonId === INTRO_ID` (`blocksOf()` in the store). `Block.settings` carries
the block format: `background` (theme-derived panel colors), `spacing` and
`width` (`'full'` = edge-to-edge band). A block's `spacing: 'normal'` (or none)
is the course's standard `settings.blockSpacing`. Text spacing: the course's
`settings.lineSpacing` / `paragraphSpacing`, a text block's own
`lineSpacing` / `paragraphSpacing` (`custom` + `paragraphGap`), drawn by the
`--sc-lh` / `--sc-ps` / `--sc-gap` rules in `blocks.css`.

## Learner rendering in three places

Blocks render in the editor (`src/blocks/components/*`, WYSIWYG), the in-app
preview (`src/preview/*`) and the exported **vanilla-JS SCORM player**
(`public/scorm-player/player.js` + `player.css`). A visual change to learner
content must be made in all three. Shared look lives in `src/styles/blocks.css`
(`sc-*`, `blk*` classes); `scripts/syncPlayerCss.mjs` copies it into
`player.css` automatically before `npm run dev` / `npm run build` (so CI and
deploy always ship it in sync); `tests/playerCss.test.ts` guards the committed copy.

## State management

`src/store/courseStore.ts` (Zustand) holds the course, the active lesson, the
selected block, and `past`/`future` history stacks. All mutations go through an
internal `mutate(fn, coalesceKey?)` helper that snapshots the course
(`structuredClone`) for undo/redo. A matching `coalesceKey` merges consecutive
edits into a single undo step (used for text typing); discrete actions omit it.
Keyboard shortcuts (Ctrl/Cmd+Z / Y) are wired by `useUndoRedoShortcuts`. See
[docs/architecture.md](./docs/architecture.md) for details.

## Projects, storage and the project .zip

- **Where a project lives:** a folder (File System Access API, Chrome / Edge),
  a folder in the browser's storage (OPFS, `browserProjects.ts`; Chrome, Edge,
  Firefox; URL `/app?p=browser:<id>`), or only the tab. The first two give the
  store a `directoryHandle`, so saving, media, history and export share one
  path. Without one, media lives in memory (`putMemoryAsset`) and Save /
  Ctrl+S download the .zip.
- **Project .zip:** `project.json`, `assets/`, `AGENTS.md` (generated),
  `user-instructions.md` (the author's notes for AI: created from a template
  once, never overwritten, editable in Project settings → AI assistant) and
  `comments.json` when there are review comments.
- **The course `id` identifies a project:** opening a .zip whose id matches the
  open project or one in the browser asks to update it (one undoable
  `replaceCourse`) or open it as new (a fresh id); a .zip with comments can
  also bring in only them. Comments are always merged, never replaced.
- **Review comments** live in `comments.json` beside `project.json`: never
  in the course, its undo history or an export. Threads point at a block by
  `blockId` (threads of a deleted block are kept: undo brings it back).
  The file is written only once there are comments and a missing one means
  none, so older projects (and older Scormly versions) are unaffected; an
  unreadable one is copied to `comments.broken.json` before it can be
  replaced. There are no accounts: the commenter's name is per browser
  (`scormly.reviewer`), typed or picked from the project's commenters.
  AGENTS.md documents the file for AI assistants.
- **Everything loaded passes `repairCourse`** (ids, types, missing fields,
  unknown block types kept but skipped). When the data model changes, update
  `BLOCK_DOCS` / the guide text in `agentGuide.ts`: it is what AI assistants
  read inside every project.

## Themes

There is one global theme per course (Rose / Ocean / Forest / Sunset / Mono /
Indigo / Crimson / Mint / Grape / Terminal). The theme is applied via a `data-theme`
attribute on the builder root (`ThemeProvider`), which overrides CSS variables in `index.css`: the accent color (`--color-brand`,
which all `*-brand` utilities read) and the button/interactive radius. Components
must use the `.btn-primary` / `.btn-secondary` / `.interactive-surface` classes
and the `*-brand` utilities so themes apply automatically.

Every theme also has a **second accent** (`--color-accent2` / `-dark`, the
player's `--accent2`; `THEME_ACCENT2` in player.js mirrors index.css) for
decorative details of learner content: labels, card numbers, a heading's
eyebrow, table and card headers. It keeps the same AA contract as the brand.

`theme: 'custom'` uses `Course.customTheme` (accent color, optional second
accent `accent2`, corner shape).
`src/theme/customTheme.ts` derives the shades, darkening the accent when
needed to keep the AA contrast rule above; the editor applies them as inline
CSS variables (`themeStyle`), and exports embed the resolved palette as
`themeTokens` in `course-data.js` for the player.

## Internationalization (i18n)

The app UI is in **English, Ukrainian, French, Spanish and German** (`LANGUAGES` in
`src/i18n/types.ts`; default English; auto-selects the first browser language
it has; the manual switch persists to localStorage). Strings
live in `src/i18n/locales/<namespace>.ts` (each exports `{ en, uk, fr, es, de }`;
`tests/i18n.test.ts` checks every language has every key, placeholder and tag). Read them
with `const { t } = useT('<namespace>')`. Do **not** hardcode user-facing text;
add keys to the appropriate namespace in every language. The app loads one
language at a time: `scripts/localeChunks.ts` cuts the locale files into a chunk
per group of namespaces (`src/i18n/groups.ts`: `landing`, `app`) and language,
and `src/i18n/load.ts` fetches the current language plus English (the
fallback) when a view needs its group. App code must not import
`src/i18n/dictionary.ts` (every language at once; it is for tests and build
scripts), and a new namespace must be added to a group
(`tests/localeGroups.test.ts`). Author-edited course
content (block data) is not localized. Keyboard shortcuts match the physical key
(`event.code`) so they work on any layout; hints come from `KEYS` in
`src/lib/keyboard.ts`.

## Landing page and routing

`App.tsx` does simple path routing (`useRoute`, URL scheme in `lib/route.ts`):
`/` renders the SEO landing page (`components/landing/Landing.tsx`; `/uk`, `/fr`, `/de`,
`/es` are the same page in that language, English stays at `/`), `/app` the
builder (`components/Builder.tsx`, the open project is `/app?p=<key>`) and
`/demo` the builder with the sample course. The host is static, so the build
copies `index.html` to `app.html`, `demo.html` and `404.html` and writes a
translated `uk.html` / `fr.html` / `es.html` / `de.html` (own title, description, canonical,
prerendered copy; hreflang links and the sitemap tie them together
(`scripts/seoPrerender.ts`; page title / description are the `metaTitle` /
`metaDescription` landing keys). A URL that names a language wins over the
saved one for that visit; on the landing the URL follows the language shown. The old hash routes (`#/app`, `#/app/<key>`,
`#/demo`) still open and are rewritten; a plain `#section` hash is an anchor on
the landing. Plain `<a href="/app">` links are followed without a page load
(`useRouteLinks`). The landing is localized, animated
(`useReveal` + CSS keyframes), and emphasizes that Scormly is open source, free,
and fully local (no data stored or transmitted). SEO meta tags are in
`index.html`.

## Conventions

- Strict TypeScript (`strict`, `noUnusedLocals`, `noUnusedParameters`).
- Make sure `npm run build` and `npx vitest run` pass before committing.
- Verify UI changes for real: the SCORM player renders from a plain page
  (copy `public/scorm-player/*` + a `course-data.js` into a scratch folder and
  screenshot with headless Chromium); the builder can be driven over CDP
  (Chromium `--remote-debugging-port` + Node's built-in `WebSocket`). With a
  long-running dev server, import the store module URL the page actually uses
  (HMR may have given it a `?t=` suffix). Stop test browsers / servers by PID:
  `pkill -f <pattern>` also matches your own shell command.
- **All code comments and documentation are in English.** UI strings go through
  i18n (every language in `LANGUAGES`). Comment only where the "why" is non-obvious.
- Don't add dependencies or abstractions beyond what the task needs.

## Deployment

The production build deploys to **GitHub Pages** via the
`.github/workflows/deploy.yml` workflow (on push to the main branch). The Pages
base path is enabled with the `GITHUB_PAGES=true` env var (see `vite.config.ts`).

## Roadmap (high level)

Done: editor, all block types (incl. process diagram, step-by-step guide,
comparison, cards, before / after, reflection), themes (incl. custom), i18n, landing,
folder / browser / tab projects with autosave and history, project .zip,
SCORM 1.2 / 2004 and cmi5 export, keyboard shortcuts, context menus,
drag-and-drop. Next: plain xAPI export; later a paid tier (AI, cloud, sharing), so
keep seams for it. See [PROGRESS.md](./PROGRESS.md).
