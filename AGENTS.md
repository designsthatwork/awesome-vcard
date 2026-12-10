# AGENTS.md

Guidance for OpenCode sessions in this repository.

This is a **fork of a personal project prepared for non-developers**. Assume the person asking may not read code: prefer small, content-level changes and plain-language explanations over refactors. Do not add dependencies, tests, or state management unless explicitly asked.

## What the site is

- Nuxt 4 (Vue 3 + TypeScript + Tailwind v4) static bilingual vCard microsite. Brand and domain are placeholders (`Our Business`, `yourdomainname.com`); the project deploys to Netlify at `https://vcard.yourdomainname.com/`.
- Per locale: `/` directory, `/consultant/<slug>/` vCard, `/consultant/<slug>/scan/` QR + installable PWA page. Chinese is prefixed with `/zh-sg/`.
- The old `/consultant/` directory URLs 301-redirect to `/`. The pre-multi-consultant `/scan` URLs are gone (no redirect, they 404).

## Source of truth

- **All content and site settings live in `i18n/en-SG.json` and `i18n/zh-SG.json`.** There is no CMS or database.
- `README.md` is the plain-language guide for non-developers; this file is the technical source of truth if they disagree. The README documents **OpenCode Desktop only** — do not add terminal-app installation steps. The desktop app's built-in terminal already covers running commands by hand.

## Commands

```bash
pnpm install
pnpm dev            # http://localhost:8080
pnpm generate       # full static build -> .output/public; also writes VCF/QR/manifests
pnpm package        # generate, copy to deployment/, zip as <YYYYMMDDHHiiss>-awesome-vcard.zip
pnpm lint           # eslint --cache
pnpm lint:eslint    # eslint --fix
pnpm type-check     # vue-tsc --build
```

- Node 22.23.5 (`.nvmrc`); Nuxt 4.7 requires Node `^22.22.3 || ^24.15.0 || >=26`. `engines.node` repeats that range and `.npmrc` sets `engine-strict=true`, so `pnpm install` rejects odd "Current" majors (23, 25) and anything older — that is how LTS-only is enforced. pnpm 12.25.1 is pinned and enforced by `.npmrc` and `package.json`. Use pnpm.
- There is no test suite and no pre-commit hook. Verify with lint, type-check, and `pnpm generate`.
- `pnpm build` is an SSR build; the site actually deploys as static via `pnpm generate`.
- `pnpm dev` serves plain HTTP on `http://localhost:8080` (no local certificate needed).
- Netlify runs `pnpm generate` and publishes `.output/public`. Nuxt also creates a `dist` symlink for compatibility; publish `.output/public` explicitly.
- `pnpm package` (`scripts/package-site.mjs`) is the no-Git delivery path: it zips `.output/public` into `deployment/` with a local-time timestamp. `deployment/` is gitignored and holds zips only (loose files from older runs are removed); older zips are kept. Uses the `zip` CLI, or `Compress-Archive` on Windows.

## Code layout

- `lib/consultant-settings.ts` is client-safe (no Node imports) and holds `common` types/defaults; `lib/consultants.ts` is build-time/Node-only (`fs`) and is imported by `nuxt.config.ts` and `modules/consultant-generator.ts`. Don't import Node APIs into app code.
- `app/composables/useConsultant.ts` resolves the slug against the current locale's messages and 404s unknown slugs.
- `app/middleware/consultant-background.ts` sets the dynamic background in `route.meta`; `definePageMeta` cannot do this.
- `app/pages/index.vue` is the consultant directory (`/` and `/zh-sg/`). Contact cards live at `app/pages/consultant/[slug]/index.vue` and their QR/PWA pages at `[slug]/scan.vue`.
- `public/.htaccess` holds the Apache/cPanel 301s for the old `/consultant/` directory URLs. Nuxt copies dotfiles out of `public/` into the build, `pnpm package` fails if it is missing, and Netlify ignores it (netlify.toml is used there).

## Editing content (the usual task)

- Every consultant is a `consultants.<slug>` block in **both** locale files. Structural fields (`order`, `photo`, `background`, `scanBackground`) must be identical across locales; translate only the copy.
- The `common` block is duplicated per locale too; keep language-neutral values (`colors`, `backgrounds`, `pwa`, URLs) identical.
- Preserve vue-i18n escaping: write `@` as `{'@'}` and `|` as `{'|'}` inside JSON strings (emails, page titles). The vCard generator strips `{'@'}` from emails.
- CTAs are data-driven under `ctas`: `id`, `title`, `url`, `target`, `ariaLabel`, optional `icon`, optional `download`. `icon` may be inline SVG (starts with `<`), an image path/URL, or empty for a text-only button. The save-contact CTA omits `url`; the page derives it at runtime from the slug and locale as `/vcf/<slug>-<en|zh>.vcf`.
- Adding a consultant: copy a block in both JSON files, set `order`, put images under `public/images/` (paths are relative to `/public`), then run `pnpm generate`. No page or route files are needed.
- There is no "default consultant" setting. The site root is the directory, and the pre-multi-consultant `/scan` URLs are intentionally not redirected (they 404).
- Per-consultant `background` / `scanBackground` override `common.backgrounds`; an empty string inherits the common value.

## First-run check and next prompt

The README presents this as **Step 2 — First run check**, immediately after OpenCode Desktop is installed and the project is opened. When the user asks for the first-run check (or has just finished setup), do a **quick** check — do not run a full build unless they ask:

1. Read this file and follow it.
2. Confirm the toolchain. `node -v` must print `v` followed by an **even** major number of at least 22 (`v22.…`, `v24.…`, `v26.…`): even majors are the LTS line; odd ones (23, 25) are short-lived “Current” builds. **If Node is missing or does not qualify, do not install it yourself and do not use a package manager or version manager.** Walk the user through the official LTS installer for their OS at <https://nodejs.org/en/download> — Windows: **Windows Installer (.msi)**, keep “Add to PATH”, or **ARM64** on ARM PCs; macOS: **macOS Installer (.pkg)**. Ask them to run it, close and reopen OpenCode, and tell you when it is done. Then re-check `node -v`.
3. Once Node is ready, confirm `pnpm -v` (or `corepack pnpm -v`) reports 12.25.1 — it is pinned by `packageManager`, so do not install a different version. A “newer pnpm available” notice is expected; ignore it.
4. Confirm the preview responds at `http://localhost:8080` (if `pnpm dev` printed a different port, such as 8081, use that). If it is not running, start it with `pnpm dev` and wait until it is ready. The first run downloads dependencies and prints a lot of scrolling output; that is expected.
5. Report the results in plain language, saying clearly that the preview is local to this computer only, is not a public website, and how to stop it. Explain any problem and its fix; do not refactor or add dependencies.

Then generate the **next prompt**:

- Produce one copyable prompt in plain language, with no code jargon.
- The prompt must first ask whether the user wants to **add a new consultant** or **replace the three demo consultants** (Ayden Lim, Betty Chew, Pheobe Kuan).
- It must collect the **English (en-SG)** details: full name, job title, country code + phone number, email, WhatsApp number, website URL, photo filename, and display order.
- It must also collect the **Chinese (zh-SG)** details: the Chinese display name (for example `English Name 中文名`), the Chinese locality if it differs, and whether the user will supply the Chinese title/summary or wants OpenCode to translate it.
- It must remind the user to put the photo in `public/images/` before running `pnpm generate`.
- It must say the profile will be added to both `i18n/en-SG.json` and `i18n/zh-SG.json`, with structural fields kept identical and only the wording translated or localized.
- Preserve vue-i18n escaping: write `@` as `{'@'}` and `|` as `{'|'}` inside text.
- Do not create or modify any consultant until the user replies with the details.

## Generated assets — never hand-edit

`modules/consultant-generator.ts` runs on `build:before` and writes, per consultant and locale:

- `public/vcf/<slug>-<en|zh>.vcf` (vCard 3.0)
- `public/images/qr/<slug>-<en|zh>.svg` (QR to the localized page with `utm_source=qrcode`)
- `public/manifest-scan-<slug>-<en|zh>.webmanifest`
- `public/consultants.json` (scan-page manifest) and `public/consultant/sw.js` + `public/zh-sg/consultant/sw.js`

It also writes `public/sw-scan.js` (a self-unregistering tombstone). All are gitignored and overwritten on every build. Run `pnpm generate` after data changes.

## Routing and i18n

- `prefix_except_default`: English has no prefix; Chinese is `/zh-sg/...`. Locale codes are `en-sg` / `zh-sg`, ISO `en-SG` / `zh-SG`.
- `trailingSlash: true` is enforced. Keep trailing slashes when building or comparing URLs (see `withTrailingSlash` in `LanguageSwitcher.vue`).
- Legacy redirects exist three times: dynamic `routeRules` in `nuxt.config.ts`, static 301s in `netlify.toml`, and Apache rules in `public/.htaccess`. Change all three when the directory URL changes (the directory is `/` and `/zh-sg/`; `/consultant/` redirects there).
- Absolute URLs use `process.dev ? 'http://localhost:8080/' : siteConfig.url`; follow that pattern.
- `nitro.prerender.ignore` drops phantom `/zh-sg/zh-sg*` routes created by i18n; don't remove it.

## UI / build quirks

- Tailwind v4 is configured in `app/assets/css/tailwind.css` via `@theme`; there is no `tailwind.config.js`. Custom utilities go in `@layer utilities` in that file.
- Use `NuxtImg` with explicit `sizes`, `width`, `height`, and `format="webp"`.
- Scan pages are `noindex, nofollow`, excluded from the sitemap, and are the only PWA. Service workers are scoped per locale (`/consultant/` and `/zh-sg/consultant/`); don't broaden their fetch handlers without understanding the caching implications.
- SEO uses `@nuxtjs/seo` plus page-level `useSeoMeta` and JSON-LD. Scan pages keep the vCard URL as canonical.
- Tests and Pinia are intentionally absent; don't introduce them.
