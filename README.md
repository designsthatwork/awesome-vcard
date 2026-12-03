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

## Install Node.js and pnpm

The site is built with two free tools: **Node.js** (runs the build) and **pnpm** (installs the project's packages). You only need to install them once.

This project expects **Node.js 22.23.5** (the version in `.nvmrc`). Newer Node versions usually work, but 22.23.5 is the tested version. Do not install anything older than 22.22.3 — the site framework refuses to build with it.

### Step 1 — Install Node.js

**Option A: Official installer (easiest)**

1. Go to [nodejs.org/en/download](https://nodejs.org/en/download).
2. Download the installer for your computer:
   - **macOS:** the `.pkg` file
   - **Windows:** the `.msi` file
3. Run the installer and accept the defaults.
   - On Windows, keep the **"Add to PATH"** option ticked.
4. Close and reopen your terminal afterwards.

If the download page offers a newer LTS version, that is fine for most tasks. To match this project exactly, use Option B or C to install 22.23.5.

**Option B: Homebrew (macOS)**

```bash
brew install node@22
brew link --overwrite --force node@22
```

Homebrew installs Node 22 in a separate folder. Add it to your PATH (see Step 2) if `node -v` cannot be found.

**Option C: nvm (macOS/Linux, for exact versions)**

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# close and reopen the terminal, then:
nvm install 22.23.5
nvm use 22.23.5
```

On Windows, use [nvm-windows](https://github.com/coreybutler/nvm-windows) instead.

### Step 2 — Check that Node.js is on your PATH

Open a **new** terminal window and run:

```bash
node -v
npm -v
```

You should see something like `v22.23.5` and a version number for npm. If you see "command not found" or "not recognized", Node is installed but not on your PATH.

**macOS / Linux**

Check where Node lives:

```bash
which node
```

If nothing is printed, add the usual locations to your shell profile:

```bash
echo 'export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

Then run `node -v` again. If you installed with nvm, make sure your `~/.zshrc` contains the nvm setup lines that the installer printed.

**Windows**

1. Open the Start menu and search for **"Edit the system environment variables"**.
2. Click **Environment Variables…**.
3. Under **User variables**, select **Path** and click **Edit…**.
4. Click **New** and add:
   ```
   C:\Program Files\nodejs\
   ```
5. Click **OK** on each window, then open a new terminal and run `node -v` again.

If you used nvm-windows, run `nvm use 22.23.5` and check again.

### Step 3 — Install pnpm

Node comes with **Corepack**, which can install the exact pnpm version this project pins in `package.json`:

```bash
corepack enable
pnpm -v
```

The first `pnpm` command may download the correct version automatically. If `pnpm` is still not found, install it with npm:

```bash
npm install -g pnpm
pnpm -v
```

You are ready when `node -v` and `pnpm -v` both print version numbers. If either command fails, close the terminal, open a new one, and try again.

---

## Preview the site on your computer

After installing Node.js and pnpm (see above), run:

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

- install packages with pnpm, using the exact versions in `pnpm-lock.yaml`
- run `pnpm generate`
- publish the `.output/public` folder

Netlify reads `.nvmrc`, so it builds with the same Node version you use locally. Connect the repository to a Netlify site once, and every push will rebuild and publish automatically.

### Publish without Git — make an upload zip

If you do not use Git, build the site and package it into one zip file:

```bash
pnpm package
```

This command:

1. builds the site (the same as `pnpm generate`),
2. copies the finished site into the `deployment/` folder,
3. creates a zip named with the date and time, for example:

```
deployment/20261203153045-awesome-vcard.zip
```

Upload that zip to [Netlify Drop](https://app.netlify.com/drop), or unzip it and upload the folder to any static host or control panel. The site files sit at the **root** of the zip, so `index.html` is at the top level — do not upload the `deployment` folder itself.

- Each run keeps older zips, which is handy for rolling back; the unzipped copy in `deployment/` is always the newest build.
- The timestamp uses your computer's local time, so the newest file sorts last.
- The `deployment/` folder is ignored by Git and safe to delete at any time.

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
| `pnpm dev` will not start | Run `pnpm install`, then `pnpm cert:generate`. If `node` or `pnpm` is not found, follow **Install Node.js and pnpm** above |
| `pnpm package` does not create a zip | Run `pnpm install` first. On Windows, PowerShell 5 or newer must be available |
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
