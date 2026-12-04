# Our Business — Digital Business Card Website

A ready-to-use, bilingual (English / 简体中文) digital business card website. Each team member gets:

- **A contact card page** — photo, name, title, a short introduction, and buttons for WhatsApp, phone, email, saving the contact, and your main website.
- **A QR code page** — a QR code that opens their contact card. Visitors can also add the QR page to their phone's home screen like an app.
- **A team directory** — one page listing everyone, in the order you choose.

The site is static, which means it is fast, inexpensive to host, and safe: there is no database and no login area to maintain.

> **This is a template fork.** The names, sample text, domain, and brand are placeholders. Replace `Our Business` and `yourdomainname.com` with your own details before sharing the site or printing QR codes.

---

## What you need

You need:

1. A computer (Windows or macOS) with internet access.
2. **An AI editor** — we recommend **Cursor** (free to start). It is a code editor with an AI assistant built in.
   - Alternative: **Visual Studio Code** + the **Cline** extension.
3. **Node.js 22.23.5** (free).

You do **not** need to know how to code. The AI assistant can make the edits for you.

---

## Step 1 — Install the AI editor

### On Windows

1. Go to [cursor.com/download](https://cursor.com/download).
2. Download the Windows installer and run it.
3. Accept the defaults.
4. Open Cursor.

### On macOS

1. Go to [cursor.com/download](https://cursor.com/download).
2. Download the macOS installer and open it.
3. Drag **Cursor** into your **Applications** folder.
4. Open Cursor from Applications.

> Prefer VS Code? Install [Visual Studio Code](https://code.visualstudio.com/download), then install the **Cline** extension from the Extensions panel. The steps below are the same.

---

## Step 2 — Install Node.js

Node.js runs the website on your computer.

### On Windows

1. Download the installer here:  
   [node-v22.23.5-x64.msi](https://nodejs.org/dist/v22.23.5/node-v22.23.5-x64.msi)
2. Run it and click **Next** until it finishes.
3. Keep the **“Add to PATH”** option ticked.
4. Close and reopen Cursor.

### On macOS

1. Download the installer here:  
   [node-v22.23.5.pkg](https://nodejs.org/dist/v22.23.5/node-v22.23.5.pkg)
2. Run it and accept the defaults.
3. Close and reopen Cursor.

### Check it worked

In Cursor, open the terminal:

- **Windows:** press `` Ctrl + ` ``
- **macOS:** press `` Cmd + ` ``

Type this and press **Enter**:

```bash
node -v
```

You should see `v22.23.5` (or a similar `v22...` number). If you see “command not found”, close Cursor, open it again, and try once more.

---

## Step 3 — Open the project

1. In Cursor, choose **File → Open Folder…** (Windows) or **File → Open…** (macOS).
2. Select the folder you downloaded from GitHub (the one containing `package.json`).
3. Open the terminal again if it is not already open.

---

## Step 4 — Let the AI set it up (easiest way)

In Cursor, open the AI chat:

- **Windows:** press `Ctrl + I`
- **macOS:** press `Cmd + I`

Paste this message and press **Enter**:

> Install the project dependencies and start the preview server. Run `pnpm install`, then `pnpm dev`. If `pnpm` is missing, run `corepack enable` first. Open http://localhost:8080 when it is ready.

The AI will run the commands for you. Wait until it says the server is ready, then open your browser at:

```
http://localhost:8080
```

> The preview uses plain **HTTP**. Do not use `https://localhost:8080`.

To stop the preview, click inside the terminal and press `Ctrl + C`.

---

## Step 5 — Make it yours (with the AI)

Open the file `i18n/en-SG.json` in Cursor. Then open the AI chat and ask, for example:

> In `i18n/en-SG.json`, change the consultant “Ayden Lim” to my details: name …, title …, phone …, email …, and update the WhatsApp link.

Then do the same for `i18n/zh-SG.json`:

> In `i18n/zh-SG.json`, make the same changes in Chinese.

Save both files (`Ctrl + S` / `Cmd + S`), then refresh `http://localhost:8080`.

### Add another person

Ask the AI:

> Add a new consultant called “Jane Tan” to both `i18n/en-SG.json` and `i18n/zh-SG.json`, based on the existing “Betty Chew” block. Use order 4, photo `/images/jane-tan-corporate-shot.png`, and translate the Chinese copy.

Put the photo in `public/images/jane-tan-corporate-shot.png` first.

### Change colours or logo

Ask the AI:

> Change the site primary colour to #123f3a in both `i18n/en-SG.json` and `i18n/zh-SG.json`.

For the logo, replace `public/images/your-business-logo.svg` with your own SVG file (keep the same filename).

---

## The two files that matter

| File | What it controls |
|---|---|
| `i18n/en-SG.json` | Everything visitors see in English |
| `i18n/zh-SG.json` | Everything visitors see in Chinese |

Only the translated wording should differ between them. **Do not edit page or design files** for normal content changes.

### Important JSON rules

- Use straight double quotes, not curly quotes.
- Put a comma between items, but **not** after the last item.
- Write `@` as `{'@'}` and `|` as `{'|'}` inside text. This is why emails look like `"name{'@'}yourdomainname.com"`. Do not “fix” it.
- Use `""` for an empty value.
- A missing comma or quote is the usual reason the site will not build.

---

## Step 6 — Publish to the web (no Git needed)

In the terminal, run:

```bash
pnpm package
```

This creates a zip file here:

```
deployment/20261203153045-awesome-vcard.zip
```

(The numbers are the date and time.)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the zip file onto the page.
3. Netlify gives you a live URL such as `https://your-site-name.netlify.app`.

The site files are at the **root** of the zip, so `index.html` is at the top level. Upload the zip itself, not the `deployment` folder.

> `deployment/` contains only zip files. Older zips are kept; loose files are removed each time. The folder is ignored by Git and safe to delete.

### Before you print QR codes

- Replace `Our Business` with your real business name.
- Replace `yourdomainname.com` with your real domain in `nuxt.config.ts`, both `i18n` files, `modules/consultant-generator.ts`, and `lib/consultant-settings.ts`.
- Replace the logo and background images.
- Update every consultant's phone, email, and links in both languages.
- Set exactly one `"default": true`.
- Run `pnpm generate` and check for errors.
- Open a few contact cards and QR pages in the preview.

The QR codes contain the domain from the settings. If you change the domain later, rebuild and reprint affected QR codes.

---

## If something looks wrong

| Problem | What to do |
|---|---|
| A person's page shows “not found” | Check their block exists in **both** language files and the slug matches the URL |
| QR code or Save Contact link is missing | Run `pnpm generate` |
| Changes do not appear | Rebuild and refresh; if using Netlify, check the deploy finished |
| The site will not build | Look for a missing comma, quote, or bracket in the JSON you edited |
| `pnpm dev` will not start | Run `pnpm install` first. If `node` or `pnpm` is not found, redo Step 2 |
| `pnpm package` does not create a zip | Run `pnpm install` first. On Windows, PowerShell 5 or newer is required |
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
- Content is data-driven from the two `i18n` JSON files.
- There is no test suite. Verify with `pnpm lint`, `pnpm type-check`, and `pnpm generate`.