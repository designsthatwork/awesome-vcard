#!/usr/bin/env node
/**
 * Copies the generated static site into ./deployment and zips it as
 * `<YYYYMMDDHHiiss>-awesome-vcard.zip`.
 *
 * This exists so the site can be published without Git: upload the zip to a
 * service such as Netlify Drop, or unzip it and upload the folder anywhere
 * that serves static files.
 *
 * Run it through `pnpm package`, which builds the site first.
 */
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = join(projectRoot, '.output', 'public')
const outputDir = join(projectRoot, 'deployment')
const archiveBaseName = 'awesome-vcard'

if (!existsSync(join(sourceDir, 'index.html'))) {
  console.error('No generated site found in .output/public.')
  console.error('Run `pnpm generate` first, or use `pnpm package` which does both.')
  process.exit(1)
}

mkdirSync(outputDir, { recursive: true })

// Strip OS metadata so it does not end up in the upload.
function removeJunkFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      removeJunkFiles(fullPath)
    } else if (entry.name === '.DS_Store' || entry.name.startsWith('._')) {
      rmSync(fullPath, { force: true })
    }
  }
}

removeJunkFiles(sourceDir)

// Replace the loose site files from a previous run, but keep earlier zips.
for (const entry of readdirSync(outputDir)) {
  if (entry.endsWith('.zip')) continue
  rmSync(join(outputDir, entry), { recursive: true, force: true })
}

cpSync(sourceDir, outputDir, { recursive: true })

const now = new Date()
const pad = value => String(value).padStart(2, '0')
const timestamp = [
  now.getFullYear(),
  pad(now.getMonth() + 1),
  pad(now.getDate()),
  pad(now.getHours()),
  pad(now.getMinutes()),
  pad(now.getSeconds()),
].join('')

const archiveName = `${timestamp}-${archiveBaseName}.zip`
const archivePath = join(outputDir, archiveName)
// Zip from the untouched build output into a temporary file outside it, so the
// archive can never contain itself, then move it into ./deployment.
const temporaryPath = join(projectRoot, `.${archiveName}`)

const zipResult = process.platform === 'win32'
  ? spawnSync('powershell.exe', [
      '-NoProfile',
      '-Command',
      `Compress-Archive -Path '${sourceDir}\\*' -DestinationPath '${temporaryPath}' -Force`,
    ], { stdio: 'inherit' })
  : spawnSync('zip', ['-r', '-q', temporaryPath, '.'], { cwd: sourceDir, stdio: 'inherit' })

if (zipResult.error || zipResult.status !== 0) {
  rmSync(temporaryPath, { force: true })
  console.error('Could not create the zip file.')
  console.error('On Windows, PowerShell 5 or newer is required. On macOS/Linux, the `zip` command must be installed.')
  process.exit(1)
}

renameSync(temporaryPath, archivePath)

const sizeInMb = (statSync(archivePath).size / 1024 / 1024).toFixed(1)

console.log('')
console.log(`Created ${archiveName} (${sizeInMb} MB)`)
console.log(`Location: ${outputDir}`)
console.log('')
console.log('To publish without Git, upload that zip to a static host:')
console.log('  - Netlify Drop: https://app.netlify.com/drop')
console.log('  - Any host that accepts a folder or zip of static files')
console.log('')
console.log('The unzipped copy of the current site is in the same folder.')
