# Our Business — Digital Business Card Website

A ready-to-use, bilingual (English / 简体中文) digital business card website.

Each person on your team gets:

- **A contact card page** — photo, name, title, a short introduction, and buttons for WhatsApp, phone, email, saving the contact, and your main website.
- **A QR code page** — a QR code that opens their contact card. Visitors can also add the QR page to their phone's home screen like an app.
- **A team directory** — one page listing everyone, in the order you choose.

The site is static, which means it is fast, inexpensive to host, and safe: there is no database and no login area to maintain.

> **This is a template fork.** The names, sample text, domain, and brand are placeholders. Replace `Our Business` and `yourdomainname.com` with your own details before sharing the site or printing QR codes.

---

## The only files most people need to edit

All wording and settings live in two files:

| File | What it controls |
| --- | --- |
| `i18n/en-SG.json` | Everything visitors see in English |
| `i18n/zh-SG.json` | Everything visitors see in Chinese |

You do **not** need to edit any page or design files to change names, phone numbers, emails, links, or button labels.

**Important:** both files must describe the same people and use the same settings. Only the translated wording should differ.

---

## Change an existing person's details

1. Open `i18n/en-SG.json`.
2. Find the `"consultants"` section, then the person's block (for example `"ayden-lim"`).
3. Edit the values you need:
   - `info.name`, `info.title`
   - `info.prefix` and `info.mobile` (for example `"+65"` and `"88015713"`)
   - `info.email`, `info.web`, `info.vcardUrl`
   - `content.executiveSummary`, `content.uspSummary`, `content.expertise`
   - `meta.title`, `meta.description`
   - `ctas` (the buttons — see below)
4. Make the same changes in `i18n/zh-SG.json`.
5. Preview the site, then rebuild it when you publish.

### The `slug`

The block name, such as `ayden-lim`, is the person's **slug**. It becomes their web address:

```
/consultant/ayden-lim/
```

Use lowercase letters, numbers, and hyphens only. Once a slug has been shared or printed as a QR code, avoid changing it — old links will stop working.

---

## Add a consultant

1. In **both** language files, copy the whole block for an existing person.
2. Paste it inside `"consultants"`, directly after the copied block.
3. Rename the block key to the new person's slug, for example `"jane-tan"`.
4. Change their details and translate the Chinese copy.
5. Set `"order"` to control where they appear in the directory. Lower numbers appear first.
6. Put their photo in `public/images/`, then set `"photo"` to the file path, for example `"/images/jane-tan.webp"`.
7. Set `"background"` and `"scanBackground"` to images in `public/images/`, or use `""` to inherit the site-wide defaults.
8. Rebuild the site.

No page files or routing changes are needed. The site creates the new pages and QR code automatically.

### Moving the main redirect (only one person)

The person with `"default": true` owns the short addresses `/` and `/scan`. This keeps already-printed QR codes working even if you later restructure the site.

- There must be **exactly one** `"default": true`.
- To move it, remove the flag from the old person, add it to the new person, and update the redirect targets in `netlify.toml`.
- If you are not sure, ask an AI assistant or developer to do this step.

---

## Remove a consultant

1. Delete their whole block from **both** language files.
2. If they were the default person, give `"default": true` to someone else and update `netlify.toml`.
3. Rebuild the site.

Their old link will show a "page not found" page. If their QR code was already printed, keep the block instead and update its details.

---

## Change site-wide settings

The `"common"` section near the top of both language files controls the look and feel:

| Setting | What it changes |
| --- | --- |
| `branding.name` | Business name used in page metadata |
| `branding.logo` | Logo shown on the loading screen and QR page |
| `branding.website` | Your main website |
| `colors.primary` | Main brand colour (QR codes, app theme, page fallback) |
| `colors.accents` | Colours for buttons, icons, and highlights |
| `colors.avatarBackground` | Background behind profile photos |
| `colors.backgroundFallback` | Solid colour used when there is no background image |
| `backgrounds.listing` | Directory page background |
| `backgrounds.consultant` | Default background for contact cards |
| `backgrounds.scan` | Default background for QR pages |
| `pwa.name`, `pwa.shortName` | Name shown when the QR page is added to a phone's home screen |
| `pwa.icons` | Home-screen icons |
| `seo.title`, `seo.description` | Default title and description for search engines |

Keep the same values in both files, except for text that genuinely needs translating.

To use your own logo, replace `public/images/your-business-logo.svg` and keep the same filename, or change the `branding.logo` path in both files.

---

## Change the buttons (CTAs)

Each button is an entry in `consultants.<slug>.ctas`:

```json
{
  "id": "whatsapp",
  "title": "WhatsApp me",
  "url": "https://wa.me/6588015713",
  "target": "_blank",
  "ariaLabel": "Contact me on WhatsApp",
  "icon": "<svg ...></svg>"
}
```

- `title` is the visible button text.
- `url` is where the button goes. Phone links start with `tel:`, email links with `mailto:`, and WhatsApp links look like `https://wa.me/<countrycode><number>`. The Save Contact button is the exception: leave `url` out and the site fills it in automatically.
- `target` is usually `null` (same tab) or `"_blank"` (new tab).
- `ariaLabel` is read by screen readers. Describe the action in plain words.
- `icon` can be inline SVG, an image path such as `"/images/icon.svg"`, or `""` for a text-only button.
- `"download": true` makes the browser download the file instead of opening it. The Save Contact button uses this.

The Save Contact button does **not** need a `url`. The site builds it automatically from the person's slug and language:

```
/vcf/<slug>-en.vcf    (English)
/vcf/<slug>-zh.vcf    (Chinese)
```

These files are created automatically when you rebuild — do not create or edit them by hand.

---

## Important rules when editing JSON

- Use straight double quotes, not curly quotes.
- Put a comma between items, but **not** after the last item.
- Escape `@` as `{'@'}` and `|` as `{'|'}` inside text. This is why email addresses look like `"name{'@'}yourdomainname.com"`. Do not "fix" it; the build converts it back for the downloadable contact file.
- Use `""` (an empty string) to mean "no image / use the default".
- If the site will not build, a missing comma or quote is the most likely cause. Compare your edit with a block that still works.

---

## Preview the site on your computer

You need [Node.js](https://nodejs.org/) version 22 and [pnpm](https://pnpm.io/). If you are not comfortable with a terminal, ask an AI assistant to run these steps.

```bash
pnpm install
pnpm cert:generate   # only the first time; requires mkcert
pnpm dev             # then open https://localhost:8080
```

Press `Ctrl+C` in the terminal to stop the preview.

The preview uses a local security certificate. If `pnpm dev` complains that a certificate file is missing, run `pnpm cert:generate` first. On macOS you can install `mkcert` with `brew install mkcert`.

To check the exact files that will be published, run:

```bash
pnpm generate
```

The finished site is written to `.output/public`.

---

## Publish the site

The site is set up for [Netlify](https://www.netlify.com/). Netlify is already configured to:

- run `npm run generate`
- publish the `dist` folder

Connect the repository to a Netlify site once, and every push will rebuild and publish automatically.

### Before you publish

- [ ] Replace `Our Business` with your real business name.
- [ ] Replace `yourdomainname.com` with your real domain in `nuxt.config.ts`, both `i18n` files, `modules/consultant-generator.ts`, and `lib/consultant-settings.ts`.
- [ ] Replace the logo and background images.
- [ ] Update every consultant's phone, email, and links in both languages.
- [ ] Set exactly one `"default": true`.
- [ ] Run `pnpm generate` and check for errors.
- [ ] Open a few contact cards and QR pages in the preview.
- [ ] Only then print or share QR codes.

The QR codes contain the domain from the settings. If you change the domain later, rebuild the site and reprint any QR codes that point to the old address.

---

## If something looks wrong

| Problem | Likely fix |
| --- | --- |
| A person's page shows "not found" | Check that their block exists in **both** language files and that the slug matches the URL |
| QR code or Save Contact link is missing | Run `pnpm generate` — these files are created during the build |
| Changes do not appear | Rebuild and refresh; if you are using Netlify, check that the deploy finished |
| The site will not build | Look for a missing comma, quote, or bracket in the JSON you edited |
| `pnpm dev` will not start | Run `pnpm cert:generate`; make sure Node 22 and pnpm are installed |
| Buttons go to the wrong place | Check `url` in the `ctas` block in both language files |
| Old links point to the previous domain | Update the domain placeholders, rebuild, and reprint affected QR codes |

**Do not edit generated files.** These are recreated on every build:

```
public/vcf/
public/images/qr/
public/consultants.json
public/manifest-scan-*.webmanifest
public/consultant/sw.js
public/zh-sg/consultant/sw.js
public/sw-scan.js
```

---

## For AI assistants and developers

- `AGENTS.md` contains the technical guidance, commands, architecture notes, and gotchas.
- The project uses Nuxt 4, Vue 3, TypeScript, Tailwind CSS v4, and `@nuxtjs/i18n`.
- Content is data-driven from the two `i18n` JSON files. Avoid changing page components for routine content updates.
- There is no test suite. Verify with `pnpm lint`, `pnpm type-check`, and `pnpm generate`.
