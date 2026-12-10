# Our Business — Digital Business Card Website

A ready-to-use, bilingual (English / 简体中文) digital business card website. Each team member gets:

- **A contact card page** — photo, name, title, a short introduction, and buttons for WhatsApp, phone, email, saving the contact, and your main website.
- **A QR code page** — a QR code that opens their contact card. Visitors can also add the QR page to their phone's home screen like an app.
- **A team directory** — the home page lists everyone, in the order you choose.

The site is static, which means it is fast, inexpensive to host, and safe: there is no database and no login area to maintain.

> **This is a template fork.** The names, sample text, domain, and brand are placeholders. Replace `Our Business` and `yourdomainname.com` with your own details before sharing the site or printing QR codes.

---

## What you need

You need:

1. A computer (Windows or macOS) with internet access.
2. **OpenCode** — a free, open-source AI coding agent. It can read your project, make edits, and run commands for you.
3. **Node.js (LTS)** — the setup step below checks for it and helps you install it if it is missing. Pick the build marked **LTS**, which always has an even version number (22, 24, 26…).

You do **not** need to know how to code. OpenCode can make the edits for you.

---

## Step 1 — Install OpenCode

OpenCode is the AI assistant you will use for every step below. The **desktop app** is the easiest option.

### On Windows

1. Go to [opencode.ai/desktop](https://opencode.ai/desktop).
2. Download **Windows (x64)** for most PCs, or **Windows (ARM64)** for newer Surface or Snapdragon laptops.
3. Run the downloaded `.exe` and accept the defaults.
4. Open **OpenCode** from the Start menu.

### On macOS

1. Go to [opencode.ai/desktop](https://opencode.ai/desktop).
2. Download the version for your Mac:
   - **Apple Silicon** for M1/M2/M3/M4 Macs (check **Apple menu → About This Mac → Chip**).
   - **Intel** for older Intel Macs.
3. Open the `.dmg` and drag **OpenCode** into your **Applications** folder.
4. Open OpenCode from Applications.

> **No account needed.** OpenCode includes free models. You can also connect ChatGPT Plus/Pro, GitHub Copilot, or another provider later in **Settings → Models**.

### First launch — choose a free model and Build mode

1. **Choose a free model.**
   - **Desktop app:** click the model name at the bottom of the chat box, open the **Free** section, and pick a model.
   - **Terminal:** press `Ctrl+X`, then `M` (or type `/models`), and pick a model from the free list.

   You can change the model at any time.

2. **Make sure Build mode is selected.** OpenCode has two main modes:
   - **Build** — can edit files and run commands. This is what you want.
   - **Plan** — read-only; it explores and suggests changes but does not make them.

   OpenCode starts in **Build** mode by default. To check or switch:
   - **Desktop app:** in the chat box, open the mode/agent selector and choose **Build** (you can also use the Command Palette).
   - **Terminal:** press **Tab** until the status bar shows **Build**.

### Prefer the terminal?

You can also install the command-line version:

- **macOS:** open Terminal and run `curl -fsSL https://opencode.ai/v2/install | bash` (or `brew install anomalyco/tap/opencode-v2`).
- **Windows:** the npm installer needs Node.js. Install Node.js from [nodejs.org/en/download](https://nodejs.org/en/download) first, then open PowerShell and run `npm install -g @opencode/cli`.

Then start it from inside your project folder with `opencode`.

---

## Step 2 — Open the project

### With the desktop app

1. Open **OpenCode**.
2. Choose **Open project** (or **Open folder**).
3. Select the folder you downloaded from GitHub. It is the one containing `package.json`.

> You can also drag the project folder onto the OpenCode window, or use the **Open project** command in the Command Palette.

### With the terminal version

1. Open a terminal.
2. Go to the project folder, for example:

   ```bash
   cd ~/Downloads/awesome-vcard
   ```

3. Start OpenCode:

   ```bash
   opencode
   ```

### Files that start with a dot

A few files in the project begin with a dot, for example `.nvmrc`, `.npmrc` and `public/.htaccess`. Your operating system hides these by default.

| Where | How to show them |
|---|---|
| **macOS Finder** | Press `Command + Shift + .` (full stop). Press it again to hide them. |
| **Windows File Explorer** | Dot files normally appear. If they do not, open **View → Show → Hidden items**. |
| **cPanel File Manager** | Click **Settings** (top right) and tick **Show Hidden Files**. |

You do not need to edit these files. `public/.htaccess` only exists so Apache/cPanel hosts turn the old `/consultant/` addresses into proper redirects.

---

## Step 3 — Set it up with one prompt

In the OpenCode chat box, paste this message and press **Enter**:

> Check whether the **LTS** version of Node.js is installed. In `node -v`, the first number must be **even** and at least 22 — for example `v22.`, `v24.` or `v26.`.
>
> - If Node.js is missing, older than 22, or an odd number (23 or 25 are short-lived “Current” builds, not LTS), stop and tell me exactly which **LTS** installer to download from nodejs.org for my operating system, then wait for me to confirm.
> - Once Node.js is ready, run `corepack enable`, then `pnpm install`, then `pnpm dev`.
> - If `pnpm` is still not found after `corepack enable`, use `corepack pnpm install` and `corepack pnpm dev` instead.
>
> When the server starts, tell me in plain language:
>
> - the exact address it printed (normally http://localhost:8080);
> - that this is a **private preview on my own computer** — it is not a live website, the address will not work on my phone or for anyone else, and it only runs while the preview is open;
> - how to stop it when I am finished.
>
> Explain any error in plain language.

OpenCode will ask for permission before it runs commands. Click **Allow** (or **Allow always**) so it can continue.

> **The first run takes a minute.** It downloads the project's dependencies, so expect a wall of scrolling text and a notice about a newer `pnpm` version. Ignore that notice — the project pins `pnpm@12.25.1` on purpose. You are done when the preview address appears.

### If OpenCode asks you to install Node.js yourself

1. Open [nodejs.org/en/download](https://nodejs.org/en/download) and download the **LTS** installer for your computer:
   - **Windows:** the **Windows Installer (.msi)**. Keep **“Add to PATH”** ticked during setup. If your PC is ARM-based (newer Surface or Snapdragon), choose **ARM64**.
   - **macOS:** the **macOS Installer (.pkg)**. It works on both Intel and Apple Silicon Macs.
2. Run the installer and accept the defaults.
3. Close and reopen **OpenCode** (and your terminal, if you are using the terminal version).
4. Tell OpenCode: **“Node.js is installed — please continue.”**

The **LTS** build always has an even version number: 22, 24, 26 and so on. If the site offers you **23** or **25**, that is the short-lived “Current” build — take LTS instead.

The project is pinned to **Node 22.23.5** (see `.nvmrc`), which is what Netlify uses. Any newer LTS works too.

> **Do not install `pnpm` separately.** This project pins `pnpm@12.25.1`. `corepack enable` sets up exactly that version, so a different pnpm could fail.

### When the server is ready

The preview does not open a browser by itself — OpenCode prints an address and you click it. Open this in your browser:

```
http://localhost:8080
```

> The preview uses plain **HTTP**. Do not use `https://localhost:8080`.
>
> **This is your private preview.** It lives only on this computer, only while the preview is running. The address will not open on your phone or for anyone else — the site is not on the internet yet. Publishing is Step 5.
>
> If OpenCode reports a different address, such as `http://localhost:8081`, use that one. It means something else on your computer was already using 8080.

To stop the preview, click **Stop** in OpenCode, or click inside the built-in terminal and press `Ctrl + C`.

When you come back later, open the project and ask OpenCode: **“Run `pnpm dev` and tell me the preview address.”**

### First run check

Once the preview loads, ask OpenCode to sanity-check the setup:

> Run the first-run check described in AGENTS.md. Keep it quick — confirm Node.js and pnpm are available and the preview loads. Report the results in plain language, then give me the next prompt to add my first consultant profile.

This reads `AGENTS.md`, verifies the essentials, and hands you a ready-to-paste prompt that asks whether you want to **add a new consultant** or **replace the three demo consultants**, then collects both the English and Chinese details.

---

## Step 4 — Make it yours (with OpenCode)

> **Tip:** if you ran the first-run check, OpenCode has already given you a ready-to-paste prompt for adding your first consultant. Send it with your details.

Open the file `i18n/en-SG.json` in OpenCode's editor (or just ask OpenCode to make the change). Then ask in the chat, for example:

> In `i18n/en-SG.json`, change the consultant “Ayden Lim” to my details: name …, title …, phone …, email …, and update the WhatsApp link.

Then do the same for `i18n/zh-SG.json`:

> In `i18n/zh-SG.json`, make the same changes in Chinese.

OpenCode saves the files as it edits them. Refresh `http://localhost:8080` to see the changes.

### Add another person

Ask OpenCode:

> Add a new consultant called “Jane Tan” to both `i18n/en-SG.json` and `i18n/zh-SG.json`, based on the existing “Betty Chew” block. Use order 4, photo `/images/jane-tan-corporate-shot.png`, and translate the Chinese copy.

Put the photo in `public/images/jane-tan-corporate-shot.png` first.

### Change colours or logo

Ask OpenCode:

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

## Step 5 — Publish to the web

Pick one of these three paths.

### Path A — cPanel File Manager (shared hosting)

If your host uses cPanel:

1. Ask OpenCode to run (or run it in a terminal):

   ```bash
   pnpm package
   ```

2. This creates a zip file here:

   ```
   deployment/20261203153045-awesome-vcard.zip
   ```

   (The numbers are the date and time.)

3. Log in to your cPanel account (your host sends you a link like `https://yourdomain.com:2083`).
4. Find and click **File Manager**.
5. Navigate to the folder where your site goes live — usually `public_html`.
6. Click **Upload**, then drop in the zip file.
7. Once uploaded, click the zip file and choose **Extract** to unpack it.
8. Make sure `index.html` sits at the top level of `public_html`.
9. Visit your domain — your site is live.

> Upload the zip itself, not the `deployment` folder.

> The zip contains a hidden `.htaccess` file (see [Files that start with a dot](#files-that-start-with-a-dot)). Use **Extract** so it comes along: it turns the old `/consultant/` addresses into real redirects on Apache/cPanel hosts. Copying files one by one usually skips it.

### Path B — Netlify Drop (fastest, no account setup needed)

1. Ask OpenCode to run (or run it in a terminal):

   ```bash
   pnpm package
   ```

2. This creates a zip file:

   ```
   deployment/20261203153045-awesome-vcard.zip
   ```

3. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
4. Drag the zip file onto the page.
5. Netlify gives you a live URL such as `https://your-site-name.netlify.app`.

### Path C — Netlify + GitHub (best for updates)

This keeps your site up to date automatically every time you push changes to GitHub.

1. **Create a Netlify account**
   - Go to [netlify.com](https://www.netlify.com/).
   - Click **Sign up** and create a free account.
   - Confirm your email address.

2. **Create a GitHub repository**
   - Log in to [github.com](https://github.com/).
   - Click the **+** menu → **New repository**.
   - Give it a name such as `awesome-vcard`, set it to **Public**, and click **Create repository**.
   - Copy the repository URL (ends in `.git`).

3. **Push your local repo to GitHub**

   Ask OpenCode to run (or run it in a terminal):

   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME/YOUR-REPO-NAME` with your actual GitHub name and repo name.

4. **Connect Netlify to GitHub**
   - Log in to [app.netlify.com](https://app.netlify.com/).
   - Click **Add new site** → **Import an existing project**.
   - Choose **GitHub** and log in to your GitHub account.
   - Select your `awesome-vcard` repository.
   - Leave the build settings as-is and click **Deploy site**.

5. Netlify builds the site on every push to `main`. The live URL appears on your site dashboard, e.g. `https://your-site-name.netlify.app`.

### Make your own domain live

If you bought `yourdomainname.com`, add it in Netlify under **Site settings → Domain management → Add custom domain**. Netlify shows you the DNS records to copy into your domain registrar.

---

### Before you print QR codes

- Replace `Our Business` with your real business name.
- Replace `yourdomainname.com` with your real domain in `lib/site-url.ts` (the one place that controls the site URL).
- Replace the logo and background images.
- Update every consultant's phone, email, and links in both languages.
- Ask OpenCode to run `pnpm generate` and check for errors.
- Open a few contact cards and QR pages in the preview.

The QR codes contain the domain from the settings. If you change the domain later, rebuild and reprint affected QR codes.

---

## If something looks wrong

| Problem | What to do |
|---|---|
| A person's page shows “not found” | Check their block exists in **both** language files and the slug matches the URL |
| QR code or Save Contact link is missing | Ask OpenCode to run `pnpm generate` |
| Changes do not appear | Ask OpenCode to run `pnpm dev` again, then refresh; if using Netlify, check the deploy finished |
| The site will not build | Look for a missing comma, quote, or bracket in the JSON you edited |
| `pnpm dev` will not start | Re-run the Step 3 prompt. If `node -v` shows an odd number (23, 25) or anything below 22, install the **LTS** build from [nodejs.org/en/download](https://nodejs.org/en/download) and reopen OpenCode |
| `pnpm package` does not create a zip | Ask OpenCode to run `pnpm install` first. On Windows, PowerShell 5 or newer is required |
| Buttons go to the wrong place | Check `url` in the `ctas` block in both language files |
| Old links point to the previous domain | Update the domain placeholder, rebuild, and reprint affected QR codes |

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

---

## Support this project

This template is free and open source. If it saved you a few hours of setup, you can buy me a coffee — it helps keep the documentation and demo content up to date.

<a href="https://ko-fi.com/designsthatwork"><img src="https://storage.ko-fi.com/cdn/kofi6.png?v=6" alt="Buy me a coffee at ko-fi.com" height="36"></a>
