# Awesome VCard — Digital Business Card Website

A ready-to-use, bilingual (English / 简体中文) digital business card website. Each team member gets:

- **A contact card page** — photo, name, title, a short introduction, and buttons for WhatsApp, phone, email, saving the contact, and your main website.
- **A QR code page** — a QR code that opens their contact card. Visitors can also add the QR page to their phone's home screen like an app.
- **A team directory** — the home page lists everyone, in the order you choose.

The site is static, which means it is fast, inexpensive to host, and safe: there is no database and no login area to maintain.

> **This is a template fork.** **Awesome VCard** is the name of this template. The names, sample text, domain, and brand are placeholders. Replace `Our Business` and `yourdomainname.com` with your own details before sharing the site or printing QR codes.

---

## What you need

You need:

1. A computer (Windows or macOS) with internet access.
2. **OpenCode Desktop** — a free, open-source AI coding agent. It can read your project, make edits, and run commands for you.
3. **Node.js (LTS)** — the first-run check in Step 2 walks you through installing it if it is missing. Pick the build marked **LTS**, which always has an even version number (22, 24, 26…).

You do **not** need to know how to code. OpenCode can make the edits for you.

---

## Step 1 — Install and set up OpenCode Desktop

OpenCode is the AI assistant you will use for every step below. The desktop app includes the chat, the editor, a preview browser, and a built-in terminal.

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
   - Click the model name at the bottom of the chat box, open the **Free** section, and pick a model.
   - You can change the model at any time.

2. **Make sure Build mode is selected.** OpenCode has two main modes:
   - **Build** — can edit files and run commands. This is what you want.
   - **Plan** — read-only; it explores and suggests changes but does not make them.

   OpenCode starts in **Build** mode by default. To check or switch, open the mode/agent selector in the chat box and choose **Build** (you can also use the Command Palette).

### Open the project

1. Open **OpenCode**.
2. Choose **Open project** (or **Open folder**).
3. Select the folder you downloaded from GitHub. It is the one containing `package.json`.

> You can also drag the project folder onto the OpenCode window, or use the **Open project** command in the Command Palette.

### Files that start with a dot

A few files in the project begin with a dot, for example `.nvmrc`, `.npmrc` and `public/.htaccess`. Your operating system hides these by default.

| Where | How to show them |
|---|---|
| **macOS Finder** | Press `Command + Shift + .` (full stop). Press it again to hide them. |
| **Windows File Explorer** | Dot files normally appear. If they do not, open **View → Show → Hidden items**. |
| **cPanel File Manager** | Click **Settings** (top right) and tick **Show Hidden Files**. |

You do not need to edit these files. `public/.htaccess` only exists so Apache/cPanel hosts turn the old `/consultant/` addresses into proper redirects.

### Open the built-in terminal when you need it

You can do everything by asking OpenCode in the chat. When you would rather type a command yourself, OpenCode Desktop has a terminal built in:

- Type `/terminal` in the chat box and press **Enter**.
- Or choose **View → Toggle Terminal** from the menu.
- Or press <kbd>Ctrl</kbd> + <kbd>`</kbd> — the backtick key is usually below <kbd>Esc</kbd>. On a Mac this is **Control**, not Command.
- Or open the **Command Palette** and choose **Toggle Terminal**.

The terminal opens in a panel already pointed at your project folder. Type the command (for example `pnpm package`) and press **Enter**. Use the same shortcut to close it. To change the shortcut, open **Settings → Shortcuts** and look for **Toggle terminal**.

---

## Step 2 — First run check

This is the first thing to run once OpenCode is set up and your project is open. The check confirms Node.js, helps you install it if needed, installs the project's dependencies, starts the preview, and finishes by giving you a ready-to-paste prompt for your first consultant.

In the OpenCode chat box, paste this message and press **Enter**:

> Run the first-run check described in AGENTS.md. Keep it quick — do not run a full build.
>
> 1. Check whether the **LTS** version of Node.js is installed. In `node -v`, the first number must be **even** and at least 22 — for example `v22.`, `v24.` or `v26.`
>    - If Node.js is missing, older than 22, or an odd number (23 or 25 are short-lived “Current” builds, not LTS), stop and guide me through installing the **LTS** build from nodejs.org for my operating system. Tell me exactly what to download and click, then wait for me to confirm before continuing.
>    - Once Node.js is ready, run `corepack enable`, then `pnpm install`, then `pnpm dev`.
>    - If `pnpm` is still not found after `corepack enable`, use `corepack pnpm install` and `corepack pnpm dev` instead.
> 2. Confirm the preview loads at the address `pnpm dev` printed.
> 3. Tell me in plain language:
>    - the exact address (normally http://localhost:8080);
>    - that this is a **private preview on my own computer** — it is not a live website, the address will not work on my phone or for anyone else, and it only runs while the preview is open;
>    - how to stop it when I am finished.
> 4. Explain any error in plain language.
> 5. Then give me the next prompt to add my first consultant profile.

OpenCode will ask for permission before it runs commands. Click **Allow** (or **Allow always**) so it can continue.

### If Node.js needs to be installed

OpenCode will tell you what to download. The short version:

1. Open [nodejs.org/en/download](https://nodejs.org/en/download) and download the **LTS** installer for your computer:
   - **Windows:** the **Windows Installer (.msi)**. Keep **“Add to PATH”** ticked during setup. If your PC is ARM-based (newer Surface or Snapdragon), choose **ARM64**.
   - **macOS:** the **macOS Installer (.pkg)**. It works on both Intel and Apple Silicon Macs.
2. Run the installer and accept the defaults.
3. Close and reopen **OpenCode** so it picks up the new Node.js.
4. Tell OpenCode: **“Node.js is installed — please continue.”**

The **LTS** build always has an even version number: 22, 24, 26 and so on. If the site offers you **23** or **25**, that is the short-lived “Current” build — take LTS instead.

The project is pinned to **Node 22.23.5** (see `.nvmrc`), which is what Netlify uses. Any newer LTS works too.

> **Do not install `pnpm` separately.** This project pins `pnpm@12.25.1`. `corepack enable` sets up exactly that version, so a different pnpm could fail.

### What the first run looks like

- **It takes a minute.** The first run downloads the project's dependencies, so expect a wall of scrolling text and a notice about a newer `pnpm` version. Ignore that notice — the project pins `pnpm@12.25.1` on purpose. You are done when the preview address appears.
- **No browser opens by itself.** OpenCode prints an address and you click it. You can also open this in your browser:

  ```
  http://localhost:8080
  ```

- **This is your private preview.** It lives only on this computer, only while the preview is running. The address will not open on your phone or for anyone else — the site is not on the internet yet. Publishing is Step 4.
- **The port may be different.** If OpenCode reports an address such as `http://localhost:8081`, use that one. It means something else on your computer was already using 8080.

To stop the preview, click **Stop** in OpenCode, or open the built-in terminal and press `Ctrl + C`.

When you come back later, open the project and ask OpenCode: **“Run `pnpm dev` and tell me the preview address.”**

### What the check gives you

At the end, OpenCode hands you a ready-to-paste prompt that asks whether you want to **add a new consultant** or **replace the three demo consultants**, then collects both the English and Chinese details. Step 3 explains how to use it.

---

## Step 3 — Make it yours (with OpenCode)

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

## Step 4 — Publish to the web

> **Set your domain before your final build.** The QR codes, share links and sitemap are generated from one value in `lib/site-url.ts`. Replace `https://vcard.yourdomainname.com/` with the address your site will really use — including `https://` and the trailing slash. If you are using a new Netlify address or a new custom domain, publish once to get the address, update this file, then publish again.

Pick one of these three paths.

### Path A — cPanel File Manager (shared hosting)

If your host uses cPanel:

1. Ask OpenCode to run:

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

### Path B — Netlify Drop (no GitHub needed)

1. **Create a free Netlify account.**
   - Go to [app.netlify.com/signup](https://app.netlify.com/signup).
   - Sign up with your email address (or with GitHub, GitLab or Bitbucket).
   - Open the confirmation email and confirm your address.

   > You can drop a zip on Netlify before signing up, but that site stays password-protected until you claim it, and it is deleted if you do not claim it within an hour. Signing in first avoids that.

2. **Build the zip.** Ask OpenCode to run:

   ```bash
   pnpm package
   ```

   This creates a zip file such as `deployment/20261203153045-awesome-vcard.zip`.

3. **Upload it.** Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the zip file onto the page.

4. **Open your site.** Netlify gives you a live address such as `https://your-site-name.netlify.app`.

5. **Make it public if asked.** New Netlify projects can start private. If you see a **Make public** button, click it — otherwise visitors see a login or password screen instead of your site.

6. **Use your own domain.**
   1. Open your project in Netlify, then choose **Domain management** in the left sidebar.
   2. Under **Production domains**, choose **Add a domain** → **Add a domain you already own**.
   3. Enter your domain (for example `yourdomainname.com`) and confirm.
   4. Choose how to connect it:
      - **Netlify DNS (easiest):** choose **Set up Netlify DNS** and copy the four nameservers Netlify shows into your domain registrar's nameserver settings.
      - **Keep your current DNS:** add the records Netlify shows at your registrar. Usually that is an **A record** for the root domain and a **CNAME record** for `www` pointing to your `*.netlify.app` address. If your registrar supports ALIAS or ANAME records, use one of those for the root domain instead.
   5. Wait for DNS to update (usually minutes, up to 48 hours). Netlify adds a free HTTPS certificate automatically.
   6. After the domain loads, update `lib/site-url.ts` to that domain, run `pnpm package`, and drop the new zip on the project's **Deploys** page. This makes the QR codes and share links use your real domain.

   > If you use email on that domain, keep your current DNS provider and add only the records Netlify shows. Switching nameservers without copying your email records can break your email.

7. **To update the site later:** build a new zip and drop it on the project's **Deploys** page. The same address updates.

### Path C — Netlify + GitHub (best for updates)

This keeps your site up to date automatically every time you push changes to GitHub.

1. **Create a Netlify account** — follow Path B step 1.

2. **Create a GitHub repository**
   - Log in to [github.com](https://github.com/).
   - Click the **+** menu → **New repository**.
   - Give it a name such as `awesome-vcard`, set it to **Public**, and click **Create repository**.
   - Copy the repository URL (ends in `.git`).

3. **Push your local repo to GitHub.** Ask OpenCode to run:

   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME/YOUR-REPO-NAME` with your actual GitHub name and repo name.

4. **Connect Netlify to GitHub**
   - Log in to [app.netlify.com](https://app.netlify.com/).
   - Choose **Add new project** → **Import a Git repository**.
   - Choose **GitHub** and allow Netlify to access your account.
   - Select your `awesome-vcard` repository.
   - Leave the build settings as they are — `netlify.toml` already sets the build command and publish folder — then click **Deploy** or **Publish**.

5. Netlify builds the site on every push to `main`. The live URL appears on your project dashboard, e.g. `https://your-site-name.netlify.app`.

6. **Use your own domain** — follow Path B step 6. With GitHub deploys, changing `lib/site-url.ts` and pushing is enough; Netlify rebuilds automatically.

---

## Add a QR page to a phone's home screen (app-like)

Each person's **QR page** can be saved to a phone's home screen. It then opens full screen, without the browser address bar, like an app. After the first visit it also keeps working offline.

> **Publish first.** This only works on the live `https://` site. It will not work on `http://localhost:8080`, and a phone cannot open the preview on your computer.

1. Find the person's QR page:
   - English: `https://YOUR-SITE/consultant/<slug>/scan/`
   - Chinese: `https://YOUR-SITE/zh-sg/consultant/<slug>/scan/`

   Replace `YOUR-SITE` with your site's address (for example `vcard.yourdomainname.com`), replace `<slug>` with the person's slug (for example `ayden-lim`), and keep the trailing slash. If you are unsure, ask OpenCode: **“What is the QR page address for Ayden Lim?”**

2. Open that exact address on the phone — not the contact card.

3. Follow the steps for the phone's browser.

### iPhone and iPad (Safari)

1. Open the QR page in **Safari**.
2. Tap the **Share** button (the square with an arrow pointing up). On newer iOS versions, tap the **More** (⋯) button first if Share is not visible.
3. Scroll down and tap **Add to Home Screen**.
4. Keep **Open as Web App** switched on (it is on by default on iOS 26 and later), then tap **Add**.

On iOS 16.4 and later, Chrome, Edge and Firefox on iPhone can also add a page from their own Share menu. The resulting app still runs on Safari's engine.

### Android (Chrome)

1. Open the QR page in **Chrome**.
2. Tap the **three-dot menu** (top-right).
3. Tap **Install app** (or **Add to Home screen**).
4. Tap **Install** or **Add**.

### Android (Firefox)

1. Open the QR page in **Firefox**.
2. Tap the **three-dot menu**.
3. Tap **Install** or **Add app to Home screen**.
4. Confirm with **Add**.

Firefox creates a shortcut that opens in a Firefox window without the address bar. It may look slightly different from Chrome's version.

### Android (Samsung Internet)

1. Open the QR page in **Samsung Internet**.
2. Tap the **menu** button (three lines or three dots, usually bottom-right).
3. Tap **Add page to** → **Home screen**.
4. Keep or shorten the name, then tap **Add**.

If a **+** or install icon appears near the address bar, tap it and choose **Install** instead.

### Other Android browsers

In Edge, Opera, Brave or another browser, open the menu and look for **Install**, **Install app**, or **Add to Home screen**.

### Removing the icon

Long-press the icon on the home screen and choose **Remove** or **Uninstall**. This removes the shortcut only; it does not delete the website.

> The installed icon is labelled **VCard QR** by default (from `common.pwa.name` in the two language files).

---

## Before you print QR codes

- Replace the whole address in `lib/site-url.ts` with the address your site really uses (including `https://` and the trailing slash), then rebuild.
- Replace `Our Business` with your real business name.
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
| `pnpm dev` will not start | Re-run the Step 2 prompt. If `node -v` shows an odd number (23, 25) or anything below 22, install the **LTS** build from [nodejs.org/en/download](https://nodejs.org/en/download) and reopen OpenCode |
| `pnpm package` does not create a zip | Ask OpenCode to run `pnpm install` first. On Windows, PowerShell 5 or newer is required |
| Buttons go to the wrong place | Check `url` in the `ctas` block in both language files |
| Old links point to the previous domain | Update the domain placeholder, rebuild, and reprint affected QR codes |
| “Add to Home Screen” is missing | Open the published `https://` scan page in the phone's own browser, not inside another app. On iPhone, use Safari |
| The home-screen app opens the wrong person | You saved the contact card or another page. Remove the icon and add that person's `/scan/` page instead |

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
