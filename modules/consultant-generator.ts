import { defineNuxtModule } from '@nuxt/kit'
import type { Nuxt } from '@nuxt/schema'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { renderSVG } from 'uqr'
import {
  CONSULTANT_LOCALES,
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
  }
})

async function generateConsultantAssets(nuxt: Nuxt) {
  const rootDir = nuxt.options.rootDir
  const siteUrl = (nuxt.options as { site?: { url?: string } }).site?.url
  const baseUrl = (siteUrl || FALLBACK_BASE_URL).replace(/\/?$/, '/')
  const publicDir = resolve(rootDir, 'public')

  try {
    const consultants = await loadConsultants(rootDir)

    // Service workers are intentionally not generated anymore (unstable caching removed).
    // But a self-unregistering tombstone is written to public/sw-scan.js so browsers
    // with a legacy installation replace it, clear its caches and release control.
    const swTemplate = await readFile(resolve(rootDir, 'lib', 'sw-scan.js'), 'utf-8')
    await writeFile(join(publicDir, 'sw-scan.js'), swTemplate, 'utf-8')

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

    await writeFile(
      join(publicDir, 'consultants.json'),
      `${JSON.stringify({ pages: scanPages }, null, 4)}\n`,
      'utf-8',
    )

    console.log('✅ Consultant vCards, QR codes, webmanifests and scan manifest generated')
  } catch (error) {
    console.error('❌ Error generating consultant assets:', error)
  }
}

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
    `ADR;TYPE=WORK;CHARSET=UTF-8;:::${info.locality};;;${info.country}`,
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
