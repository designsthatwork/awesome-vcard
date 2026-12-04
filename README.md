# Our Business — Digital Business Card Website

A ready-to-use, bilingual (English / 简体中文) digital business card website. Each team member gets:

- **A contact card page** — photo, name, title, a short introduction, and buttons for WhatsApp, phone, email, saving the contact, and your main website.
- **A QR code page** — a QR code that opens their contact card. Visitors can also add the QR page to their phone's home screen like an app.
- **A team directory** — one page listing everyone, in the order you choose.

The site is static, which means it is fast, inexpensive to host, and safe: there is no database and no login area to maintain.

> **This is a template fork.** The names, sample text, domain, and brand are placeholders. Replace `Our Business` and `yourdomainname.com` with your own details before sharing the site or printing QR codes.

---

## What you need before you start

You only need a computer with internet access and **Visual Studio Code** (free) plus a terminal.

1. **Install Node.js 22.23.5** (see *Install Node.js and pnpm* below).
2. **Install pnpm** (`pnpm install`).
3. Open `i18n/en-SG.json` and `i18n/zh-SG.json` in VS Code.

Everything else is done by running commands.

---

## See it running first

After installing, open a **new terminal window** and run:

```bash
pnpm install
pnpm dev             # then open http://localhost:8080
```

Press `Ctrl+C` in the terminal to stop the preview.

> The preview runs over plain **HTTP**, so it needs no self-signed certificate. If you have an old bookmark pointing at `https://localhost:8080`, change it to `http://localhost:8080`. You do **not** need to run `pnpm cert:generate` or install `mkcert`.

---

## The two files you really need to edit

| File | What it controls |
|---|---|
| `i18n/en-SG.json` | Everything visitors see in English |
| `i18n/zh-SG.json` | Everything visitors see in Chinese |

Only the translated wording differs between them. **Do NOT edit any page or design files** to change names, phone numbers, emails, links, or button labels.

### Change an existing person

1. Open `i18n/en-SG.json`.
2. Go to the **`consultants`** section, find the block (e.g. `"ayden-lim"`).
3. Edit these fields:
   - `info.name`, `info.title`
   - `info.prefix` and `info.mobile` (e.g. `"+65"` and `"88015713"`)
   - `info.email`, `info.web`, `info.vcardUrl`
   - `content.executiveSummary`, `content.uspSummary`, `content.expertise`
   - `meta.title`, `meta.description`
   - each `ctas` entry: `id`, `title`, `url`, `target`, `ariaLabel`, `icon`, `download`
4. Make the same changes in `i18n/zh-SG.json`.
5. Preview the site, then rebuild.

### Add a new person

1. In **both** language files, copy an entire existing block.
2. Paste it inside `"consultants"`, directly after the copied block.
3. Rename the key to the new slug (lowercase letters, numbers, hyphens only, e.g. `"jane-tan"`).
4. Fill in their details and translate the Chinese copy.
5. Set `"order"` (lower number = appears earlier in the list).
6. Put their photo in `public/images/<slug>-corporate-shot.png` and set `"photo"` to `/images/<slug>-corporate-shot.png`.
7. Set `"background"` and `"scanBackground"` to images in `public/images/`, or use `""` to inherit the site-wide defaults.
8. Rebuild the site.

No page files or routing changes are needed — the site creates the pages and QR code automatically.

### Remove a person

Delete their whole block from **both** language files.
- If they were the default (`"default": true`), give `"default": true` to someone else and update the 301 redirects in `netlify.toml`.

### Move the main redirect (only one person)

There must be **exactly one** `"default": true`. To move it, remove the flag from the old person, add it to the new person, and update the redirect targets in `netlify.toml`. If you're unsure, ask an AI assistant or developer.

### Change site-wide look

Edit the `"common"` section near the top of both files:

| Setting | What it changes |
|---|---|
| `branding.name` | Business name used in page metadata |
| `branding.logo` | Logo shown on the loading screen and QR page |
| `branding.website` | Your main website |
| `colors.primary` | Main brand colour (QR codes, app theme, page fallback) |
| `colors.accents.base` | Accent base colour |
| `colors.accents.soft` | Soft accent colour |
| `colors.accents.icon` | Icon colour |
| `colors.avatarBackground` | Background behind profile photos |
| `colors.backgroundFallback` | Solid colour when no background image |
| `backgrounds.listing` | Directory page background |
| `backgrounds.consultant` | Default background for contact cards |
| `backgrounds.scan` | Default background for QR pages |
| `pwa.name`, `pwa.shortName` | Name shown when the QR page goes to a phone's home screen |
| `pwa.icons` | Home-screen icons |
| `seo.title`, `seo.description` | Default search title and description |

Keep the same values in both files, except for text that genuinely needs translating. To use your own logo, replace `public/images/your-business-logo.svg` and/or `branding.logo` path in both files.

### Change the buttons (CTAs)

Each button is one entry in `consultants.<slug>.ctas`:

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

- `title` = visible text
- `url`: `tel:` for phone, `mailto:` for email, `https://wa.me/...` for WhatsApp. The **Save Contact** button omits `url` — the site fills it in automatically.
- `target`: usually `null` (same tab) or `"_blank"`.
- `ariaLabel`: spoken label for screen readers.
- `icon`: inline SVG, image path such as `"/images/icon.svg"`, or `""` for text-only.
- `"download": true` makes the browser save the file instead of opening it. The Save Contact button uses this.

The Save Contact button does **not** need a `url`. The site builds it from the person's slug and language:

```
/vcf/<slug>-en.vcf    (English)
/vcf/<slug>-zh.vcf    (Chinese)
```

These files are created automatically on rebuild — never hand-edit them.

### Important JSON rules

- Straight double quotes, commas between items, **no trailing comma**.
- Escape `@` as `{'@'}` and `|` as `{'|'}` inside strings (this is why emails look like `"name{'@'}yourdomainname.com"`).
- Use `""` for empty string.
- A missing comma or quote breaks the build.

### Install Node.js and pnpm

Node 22.23.5 (from `.nvmrc`). Newer versions work too, but 22.23.5 is tested. Don't install anything older than 22.22.3.

#### Option A: Official installer
1. Download the `.pkg` (macOS) or `.msi` (Windows) from [nodejs.org](https://nodejs.org/en/download).
2. Run the installer, tick **"Add to PATH"** on Windows.
3. Close/reopen Terminal.

#### Option B: Homebrew (macOS)
```bash
brew install node@22
brew link --overwrite --force node@22
```

#### Option C: nvm (exact version)
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
nvm install 22.23.5
nvm use 22.23.5
```
On Windows, use [nvm-windows](https://github.com/coreybutler/nvm-windows).

Check `which node` and `pnpm -v` in a fresh terminal. If not found, add the usual locations to `~/.zshrc` (Linux/macOS) or Environment Variables (Windows).

#### Option D: Corepack (recommended)
```bash
corepack enable
pnpm -v
```
If `pnpm` still isn't found, `npm install -g pnpm`.

---

## Preview the site

After installing, run:

```bash
pnpm install
pnpm dev             # then open http://localhost:8080
```

Press `Ctrl+C` to stop. No certificate setup needed.

---

## Publish

### Option A: Deploy straight to Netlify (Git)

Connect the repo to Netlify once. Every push rebuilds and publishes.

### Option B: Publish without Git (zip)

Run `pnpm package` — it builds the site and zips it:

```
deployment/20261203153045-awesome-vcard.zip
```

Upload that zip to **Netlify Drop** or any static-host drop zone. The zip root contains `index.html` at the top level. `deployment/` holds zips only; older zips stay, loose files are wiped. `.gitignore` excludes `deployment`.

Before publishing:
- Replace `Our Business` and `yourdomainname.com`
- Set one `"default": true`
- Update logos/backgrounds
- Update every consultant
- Run `pnpm generate`

### Before you print QR codes

Open a few contact cards and QR pages in the preview. Only then print or share QR codes.

---

## Troubleshooting

| Symptom | Likely fix |
|---|---|
| Page shows "not found" | Block exists in both files, slug matches URL |
| QR/Save Contact missing | Rerun `pnpm generate` |
| Changes don't appear | Rebuild |
| Won't build | Check JSON commas/quotes |
| `pnpm dev` won't start | Run `pnpm install`, then `pnpm dev` |
| Zip doesn't make | Run `pnpm install` first; PowerShell on Windows |
| Buttons go to wrong place | Check `url` in `ctas` |
| Old links point to old domain | Update domain placeholders, rebuild |

**Never edit generated files** — they're rebuilt each time.

---

## For AI assistants and developers

- `AGENTS.md` has the technical notes, architecture, gotchas.
- Project stack: Nuxt 4, Vue 3, TypeScript, Tailwind CSS v4, `@nuxtjs/i18n`.
- Content lives entirely in the two `i18n` JSON files.
- No test suite; verify with `pnpm lint`, `pnpm type-check`, `pnpm generate`.

Enjoy building your business card website! 🎉
