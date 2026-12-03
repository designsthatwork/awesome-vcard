import { readFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { LOCALE_ASSET_SUFFIXES, resolveCommonSettings, type ConsultantCommon } from './consultant-settings'

/**
 * Structural settings shared by every locale for a consultant. They live in
 * `consultants.<slug>` in each i18n JSON file (repeated per language), next to
 * the translated copy, so there is no separate content source.
 */
export interface ConsultantSettings {
  /** Used for the legacy `/` and `/scan` redirects. Only one should be true. */
  default?: boolean
  /** Ordering hint for a future consultant directory. */
  order?: number
  /** Profile photo, relative to /public. */
  photo: string
  /** Background image for the consultant vCard page. */
  background: string
  /** Background image for the consultant scan page. */
  scanBackground: string
}

/** A consultant plus the slug derived from its i18n key. */
export interface ConsultantContent extends ConsultantSettings {
  /** URL segment: /consultant/<slug>/ */
  slug: string
}

export interface ConsultantInfo {
  name: string
  title: string
  country: string
  locality: string
  prefix: string
  mobile: string
  email: string
  web: string
  vcardUrl: string
}

export interface ConsultantCta {
  id: string
  title: string
  /** Omitted for generated links (the Save Contact button), filled in at runtime. */
  url?: string
  target?: string | null
  ariaLabel: string
  /** Inline SVG markup, an image URL/path, or empty for no icon. */
  icon?: string | null
  /** Marks the link as a file download (e.g. the vCard). */
  download?: boolean
}

/** Shape of a single `consultants.<slug>` block in an i18n JSON file. */
export interface ConsultantMessages extends ConsultantSettings {
  a11y: {
    saveContact: string
    qrCode: string
  }
  info: ConsultantInfo
  meta: {
    title: string
    description: string
  }
  content: {
    executiveSummary: string
    uspSummary: string
    quote?: string
    expertise: string
  }
  ctas: ConsultantCta[]
}

/**
 * Site-wide settings shared by every consultant. They live under `common` in
 * each i18n JSON file (repeated per language, like the consultant settings).
 */
export type { ConsultantCommon } from './consultant-settings'
export { DEFAULT_COMMON, resolveCommonSettings } from './consultant-settings'

export interface I18nMessages {
  common?: import('./consultant-settings').ConsultantCommon
  consultants?: Record<string, ConsultantMessages>
}

export interface ConsultantLocale {
  /** i18n locale code */
  code: string
  /** i18n message file inside /i18n */
  file: string
  /** URL prefix used by the `prefix_except_default` strategy */
  prefix: string
  /** Suffix used for generated assets: vcf, QR SVGs and webmanifests */
  assetSuffix: string
  /** BCP47 language tag used for SEO features */
  language: string
}

export const CONSULTANT_LOCALES: ConsultantLocale[] = [
  {
    code: 'en-sg',
    file: 'en-SG.json',
    prefix: '',
    assetSuffix: LOCALE_ASSET_SUFFIXES['en-sg'],
    language: 'en-SG',
  },
  {
    code: 'zh-sg',
    file: 'zh-SG.json',
    prefix: 'zh-sg/',
    assetSuffix: LOCALE_ASSET_SUFFIXES['zh-sg'],
    language: 'zh-SG',
  },
]

export const DEFAULT_CONSULTANT_SLUG = 'ayden-lim'

function readMessages(rootDir: string, file: string): I18nMessages | undefined {
  try {
    return JSON.parse(readFileSync(resolve(rootDir, 'i18n', file), 'utf-8')) as I18nMessages
  } catch {
    return undefined
  }
}

/**
 * Synchronous variant used by nuxt.config.ts for the legacy redirect rules.
 * Reads the i18n JSON files directly. Falls back to DEFAULT_CONSULTANT_SLUG.
 */
export function getDefaultConsultantSlug(rootDir: string): string {
  const locales = CONSULTANT_LOCALES.map((locale) => readMessages(rootDir, locale.file))
    .filter((messages): messages is I18nMessages => Boolean(messages))

  for (const messages of locales) {
    for (const [slug, consultant] of Object.entries(messages.consultants ?? {})) {
      if (consultant.default === true) return slug
    }
  }

  for (const messages of locales) {
    if (messages.consultants?.[DEFAULT_CONSULTANT_SLUG]) return DEFAULT_CONSULTANT_SLUG
  }

  const first = locales.find((messages) => Object.keys(messages.consultants ?? {}).length > 0)
  return Object.keys(first?.consultants ?? {})[0] ?? DEFAULT_CONSULTANT_SLUG
}

/**
 * Synchronous variant used by nuxt.config.ts for site-wide defaults (site name,
 * fallback title/description, theme colour). Reads the default locale's
 * `common` block and falls back to `DEFAULT_COMMON`.
 */
export function getCommonSettingsSync(rootDir: string): ConsultantCommon {
  const messages = readMessages(rootDir, CONSULTANT_LOCALES[0]!.file)
  return resolveCommonSettings(messages?.common)
}

/**
 * Read every consultant from the i18n JSON files. Settings are taken from the
 * first locale that defines a consultant (English by default); the same values
 * are expected in every locale file.
 */
export async function loadConsultants(rootDir: string): Promise<ConsultantContent[]> {
  const locales = await Promise.all(
    CONSULTANT_LOCALES.map((locale) =>
      loadI18nMessages(rootDir, locale.file).catch(() => ({}) as I18nMessages),
    ),
  )

  const bySlug = new Map<string, ConsultantContent>()

  for (const messages of locales) {
    for (const [slug, entry] of Object.entries(messages.consultants ?? {})) {
      if (bySlug.has(slug)) continue
      bySlug.set(slug, {
        slug,
        default: entry.default,
        order: entry.order,
        photo: entry.photo,
        background: entry.background,
        scanBackground: entry.scanBackground,
      })
    }
  }

  return [...bySlug.values()].sort((a, b) => {
    const order = (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER)
    return order || a.slug.localeCompare(b.slug)
  })
}

export async function loadI18nMessages(rootDir: string, file: string): Promise<I18nMessages> {
  const raw = await readFile(resolve(rootDir, 'i18n', file), 'utf-8')
  return JSON.parse(raw) as I18nMessages
}

/** Build a trailing-slash path for a consultant, e.g. /zh-sg/consultant/ayden-lim/scan/ */
export function consultantPath(
  slug: string,
  locale: ConsultantLocale,
  suffix = '',
): string {
  const base = `/${locale.prefix}consultant/${slug}/`
  return suffix ? `${base}${suffix.replace(/^\//, '')}` : base
}

/** Build the consultant directory path for a locale, e.g. /zh-sg/consultant/ */
export function consultantDirectoryPath(locale: ConsultantLocale): string {
  return `/${locale.prefix}consultant/`
}
