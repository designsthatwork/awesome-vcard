import { defineNuxtModule } from '@nuxt/kit'
import type { Nuxt } from '@nuxt/schema'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { renderSVG } from 'uqr'
import {
  CONSULTANT_LOCALES,
  DEFAULT_CONSULTANT_SLUG,
  consultantDirectoryPath,
  consultantPath,
  loadConsultants,
  loadI18nMessages,
  type ConsultantContent,
  type ConsultantInfo,
  type ConsultantLocale,
} from '../lib/consultants'
import { resolveCommonSettings, type ConsultantCommon } from '../lib/consultant-settings'
import { SITE_URL } from '../lib/site-url'

const FALLBACK_BASE_URL = SITE_URL

export default defineNuxtModule({
  meta: {
    name: 'consultant-generator',
    configKey: 'consultantGenerator',
  },
  setup(_options: unknown, nuxt: Nuxt) {
    // Every consultant gets a vCard page and a scan page in every locale, plus
    // one consultant directory per locale at the site root (`/`, `/zh-sg/`).
    nuxt.hook('prerender:routes', async (ctx) => {
      const consultants = await loadConsultants(nuxt.options.rootDir)

      for (const locale of CONSULTANT_LOCALES) {
        ctx.routes.add(consultantDirectoryPath(locale))
      }

      for (const consultant of consultants) {
        for (const locale of CONSULTANT_LOCALES) {
          ctx.routes.add(consultantPath(consultant.slug, locale))
          ctx.routes.add(consultantPath(consultant.slug, locale, 'scan/'))
        }
      }
    })

    nuxt.hook('build:before', async () => {
      await generateConsultantAssets(nuxt)
    })
  },
})

async function generateConsultantAssets(nuxt: Nuxt) {
  const rootDir = nuxt.options.rootDir
  const siteUrl = (nuxt.options as { site?: { url?: string } }).site?.url
  const baseUrl = (siteUrl || FALLBACK_BASE_URL).replace(/\/?$/, '/')
  const publicDir = resolve(rootDir, 'public')

  try {
    const consultants = await loadConsultants(rootDir)
    const defaultConsultant = consultants.find((consultant) => consultant.default)
      ?? consultants.find((consultant) => consultant.slug === DEFAULT_CONSULTANT_SLUG)
      ?? consultants[0]

    await writeScanServiceWorkers(
      rootDir,
      publicDir,
      defaultConsultant?.slug ?? DEFAULT_CONSULTANT_SLUG,
    )

    const locales = await Promise.all(
      CONSULTANT_LOCALES.map(async (locale) => ({
        locale,
        messages: await loadI18nMessages(rootDir, locale.file),
      })),
    )

    const scanPages: Array<{ url: string, manifest: string }> = []

    for (const consultant of consultants) {
      for (const { locale, messages } of locales) {
        const entry = messages.consultants?.[consultant.slug]

        if (!entry) {
          console.warn(`⚠️  Missing i18n entry "consultants.${consultant.slug}" in ${locale.file}`)
          continue
        }

        const common = resolveCommonSettings(messages.common)

        await writeVCard(publicDir, consultant, locale, entry.info, common.branding.name)
        await writeQrCode(publicDir, consultant, locale, baseUrl, common.colors.primary)

        const manifest = await writeManifest(
          publicDir,
          consultant,
          locale,
          entry.meta.description,
          common.colors.primary,
          common.pwa,
        )
        scanPages.push({
          url: consultantPath(consultant.slug, locale, 'scan/'),
          manifest,
        })
      }
    }

    const defaultScanPage = defaultConsultant
      ? consultantPath(defaultConsultant.slug, CONSULTANT_LOCALES[0]!, 'scan/')
      : '/scan/'

    await writeFile(
      join(publicDir, 'consultants.json'),
      `${JSON.stringify({ defaultScanPage, pages: scanPages }, null, 4)}\n`,
      'utf-8',
    )

    console.log('✅ Consultant vCards, QR codes, webmanifests, service workers and scan manifest generated')
  } catch (error) {
    console.error('❌ Error generating consultant assets:', error)
  }
}

function isDefaultConsultant(consultant: ConsultantContent) {
  return consultant.default === true || consultant.slug === DEFAULT_CONSULTANT_SLUG
}

/**
 * Writes one worker per locale to public/<prefix>consultant/sw.js. The script
 * location keeps the browser-enforced scope to that locale's consultant routes
 * (/consultant/ and /zh-sg/consultant/) instead of the whole origin. The cache
 * name is stamped per build so a deploy installs a new worker and deletes the
 * previous precache instead of serving HTML that references hashed bundles
 * which no longer exist.
 *
 * public/sw-scan.js is kept as a self-unregistering tombstone so browsers that
 * still have the old root-scoped worker installed replace it, clear its cache
 * and release control of the whole site on their next update check.
 */
async function writeScanServiceWorkers(
  rootDir: string,
  publicDir: string,
  defaultConsultantSlug: string,
) {
  const template = await readFile(resolve(rootDir, 'lib', 'sw-scan.js'), 'utf-8')
  const version = `${Date.now().toString(36)}`

  for (const locale of CONSULTANT_LOCALES) {
    const source = template
      .replaceAll('__CACHE_VERSION__', version)
      .replaceAll('__LOCALE__', locale.assetSuffix)
      .replaceAll('__LOCALE_PREFIX__', locale.prefix)
      .replaceAll('__SCAN_PATH__', `^/${locale.prefix}consultant/[^/]+/scan/?$`)
      .replaceAll(
        '__DEFAULT_SCAN_PAGE__',
        consultantPath(defaultConsultantSlug, locale, 'scan/'),
      )

    const filePath = join(publicDir, locale.prefix, 'consultant', 'sw.js')
    await mkdir(dirname(filePath), { recursive: true })
    await writeFile(filePath, source, 'utf-8')
  }

  await writeFile(join(publicDir, 'sw-scan.js'), RETIRED_SERVICE_WORKER, 'utf-8')
}

const RETIRED_SERVICE_WORKER = `// Retired root-scoped worker from earlier releases. It unregisters itself and
// removes the old scan caches as soon as a browser picks up this update.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith('scan-'))
        .map((key) => caches.delete(key)),
    );
    await self.registration.unregister();
  })());
});
`

async function writeVCard(
  publicDir: string,
  consultant: ConsultantContent,
  locale: ConsultantLocale,
  info: ConsultantInfo,
  brand: string,
) {
  const vcfDir = join(publicDir, 'vcf')
  await mkdir(vcfDir, { recursive: true })

  const content = createVCard(info, brand)
  await writeFile(join(vcfDir, `${consultant.slug}-${locale.assetSuffix}.vcf`), content, 'utf-8')

  // Keep the pre-multi-consultant URLs working for previously shared links.
  if (isDefaultConsultant(consultant)) {
    await writeFile(join(vcfDir, `contact-${locale.assetSuffix}.vcf`), content, 'utf-8')
  }
}

function createVCard(info: ConsultantInfo, brand: string) {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN;CHARSET=UTF-8:${info.name}`,
    `N;CHARSET=UTF-8:${info.name.split(' ').reverse().join(';')};;;`,
    `TITLE;CHARSET=UTF-8:${info.title}`,
    `ORG;CHARSET=UTF-8:${brand}`,
    `TEL;TYPE=CELL:${info.prefix}${info.mobile}`,
    `EMAIL:${info.email.replace("{'@'}", '@')}`,
    `URL:${info.vcardUrl}`,
    `ADR;TYPE=WORK;CHARSET=UTF-8:;;${info.locality};;;${info.country}`,
    'END:VCARD',
  ].join('\n')
}

async function writeQrCode(
  publicDir: string,
  consultant: ConsultantContent,
  locale: ConsultantLocale,
  baseUrl: string,
  primaryColor: string,
) {
  const qrDir = join(publicDir, 'images', 'qr')
  await mkdir(qrDir, { recursive: true })

  const url = new URL(consultantPath(consultant.slug, locale), baseUrl)
  url.searchParams.set('utm_source', 'qrcode')
  url.searchParams.set('utm_medium', 'referral')

  const svg = renderSVG(url.toString(), { ecc: 'H', border: 1, blackColor: primaryColor })
  await writeFile(join(qrDir, `${consultant.slug}-${locale.assetSuffix}.svg`), svg, 'utf-8')

  if (isDefaultConsultant(consultant)) {
    await writeFile(join(qrDir, `qr-${locale.assetSuffix}.svg`), svg, 'utf-8')
  }
}

async function writeManifest(
  publicDir: string,
  consultant: ConsultantContent,
  locale: ConsultantLocale,
  description: string,
  primaryColor: string,
  pwa: ConsultantCommon['pwa'],
) {
  const scanPath = consultantPath(consultant.slug, locale, 'scan/')
  const fileName = `manifest-scan-${consultant.slug}-${locale.assetSuffix}.webmanifest`

  const manifest = {
    id: scanPath,
    name: pwa.name,
    short_name: pwa.shortName,
    description,
    start_url: `${scanPath}?utm_source=homescreen&utm_medium=referral`,
    scope: scanPath,
    display: 'standalone',
    background_color: primaryColor,
    theme_color: primaryColor,
    icons: pwa.icons,
  }

  await writeFile(join(publicDir, fileName), `${JSON.stringify(manifest, null, 4)}\n`, 'utf-8')
  return `/${fileName}`
}
