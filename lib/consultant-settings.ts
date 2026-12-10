/**
 * Site-wide settings shared by every consultant. They live under `common` in
 * each i18n JSON file (repeated per language, like the consultant settings).
 *
 * Kept free of Node imports so the app (client and server bundle) can import
 * this module. Build-time content loading lives in `lib/consultants.ts`.
 */
import { SITE_URL } from "./site-url";

/**
 * Locale code → suffix used in generated file names (vCard, QR code and
 * webmanifest). The app uses the same map to build the Save Contact URL at
 * runtime, so the JSON does not need to hard-code it.
 */
export const LOCALE_ASSET_SUFFIXES = {
  'en-sg': 'en',
  'zh-sg': 'zh',
} as const
export interface ConsultantCommon {
  branding: {
    /** Logo used by the loading overlay and the scan page. */
    logo: string
    /** Brand name used for `og:site_name` and schema.org. */
    name: string
    /** Brand website used for schema.org `sameAs`. */
    website: string
  }
  colors: {
    /** Main brand colour: QR codes, PWA theme and loading overlay. */
    primary: string
    /** UI highlight colours. */
    accents: {
      base: string
      soft: string
      icon: string
    }
    /** Shown behind avatars so transparent images keep contrast. */
    avatarBackground: string
    /** Solid page colour when no background image is configured. */
    backgroundFallback: string
  }
  backgrounds: {
    /** Site root (`/`) directory background. Empty string = use the fallback colour. */
    listing: string
    /** Default consultant vCard background. Empty string = fallback colour. */
    consultant: string
    /** Default consultant scan-page background. Empty string = fallback colour. */
    scan: string
  }
  pwa: {
    /** Install name shown in the app launcher / install prompt. */
    name: string
    /** Short install name. */
    shortName: string
    /** iOS status bar style, e.g. `black-translucent`. */
    statusBarStyle: string
    /** iOS home-screen icon. */
    appleTouchIcon: string
    /** Manifest icons. */
    icons: ConsultantPwaIcon[]
  }
  seo: {
    /** Fallback document title (pages override it with their own meta). */
    title: string
    /** Fallback meta description (pages override it with their own meta). */
    description: string
  }
}

export interface ConsultantPwaIcon {
  src: string
  sizes: string
  type: string
  purpose: string
}

export const DEFAULT_COMMON: ConsultantCommon = {
  branding: {
    logo: '/images/your-business-logo.svg',
    name: 'Our Business',
    website: SITE_URL,
  },
  colors: {
    primary: '#123f3a',
    accents: {
      base: '#0f766e',
      soft: '#99f6e4',
      icon: '#5eead4',
    },
    avatarBackground: '#9ca3af',
    backgroundFallback: '#123f3a',
  },
  backgrounds: {
    listing: '',
    consultant: '',
    scan: '',
  },
  pwa: {
    name: 'VCard QR',
    shortName: 'VCard QR',
    statusBarStyle: 'black-translucent',
    appleTouchIcon: '/icons/icon-180.png',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  },
  seo: {
    title: 'Planning Consultants Singapore',
    description:
      'Trusted Planning Consultants in Singapore, helping individuals and families make clear, thoughtful decisions at their own pace.',
  },
}

/** Merge a `common` block with defaults. Backgrounds intentionally do not default to an image. */
export function resolveCommonSettings(common?: ConsultantCommon): ConsultantCommon {
  return {
    branding: {
      logo: common?.branding?.logo || DEFAULT_COMMON.branding.logo,
      name: common?.branding?.name || DEFAULT_COMMON.branding.name,
      website: common?.branding?.website || DEFAULT_COMMON.branding.website,
    },
    colors: {
      primary: common?.colors?.primary || DEFAULT_COMMON.colors.primary,
      accents: {
        base: common?.colors?.accents?.base || DEFAULT_COMMON.colors.accents.base,
        soft: common?.colors?.accents?.soft || DEFAULT_COMMON.colors.accents.soft,
        icon: common?.colors?.accents?.icon || DEFAULT_COMMON.colors.accents.icon,
      },
      avatarBackground: common?.colors?.avatarBackground || DEFAULT_COMMON.colors.avatarBackground,
      backgroundFallback:
        common?.colors?.backgroundFallback
        || common?.colors?.primary
        || DEFAULT_COMMON.colors.backgroundFallback,
    },
    backgrounds: {
      listing: common?.backgrounds?.listing ?? '',
      consultant: common?.backgrounds?.consultant ?? '',
      scan: common?.backgrounds?.scan ?? '',
    },
    pwa: {
      name: common?.pwa?.name || DEFAULT_COMMON.pwa.name,
      shortName: common?.pwa?.shortName || DEFAULT_COMMON.pwa.shortName,
      statusBarStyle: common?.pwa?.statusBarStyle || DEFAULT_COMMON.pwa.statusBarStyle,
      appleTouchIcon: common?.pwa?.appleTouchIcon || DEFAULT_COMMON.pwa.appleTouchIcon,
      icons: common?.pwa?.icons?.length
        ? common.pwa.icons
        : DEFAULT_COMMON.pwa.icons,
    },
    seo: {
      title: common?.seo?.title || DEFAULT_COMMON.seo.title,
      description: common?.seo?.description || DEFAULT_COMMON.seo.description,
    },
  }
}
