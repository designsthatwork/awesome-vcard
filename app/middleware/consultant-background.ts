import {
  resolveCommonSettings,
  type ConsultantCommon,
} from '~~/lib/consultant-settings'
import type { ConsultantMessages } from '~~/lib/consultants'

/**
 * Sets the full-page background for consultant routes before the layout
 * renders. `definePageMeta` cannot be dynamic, so this middleware resolves the
 * consultant and the shared `common` settings from the current locale's i18n
 * messages and writes the image into route meta. An empty value means "no
 * image" and lets the layout fall back to the configured colour.
 */
export default defineNuxtRouteMiddleware((to) => {
  // Match `/consultant`, `/consultant/`, `/zh-sg/consultant/...` and friends.
  const segments = to.path.split('/').filter(Boolean)
  if (!segments.includes('consultant')) return

  const { $i18n } = useNuxtApp()
  const common = resolveCommonSettings($i18n.tm('common') as unknown as ConsultantCommon | undefined)
  const slug = typeof to.params.slug === 'string' ? to.params.slug : ''
  const isScanPage = to.path.replace(/\/$/, '').endsWith('/scan')

  if (!slug) {
    // /consultant/ and /zh-sg/consultant/
    to.meta.bgImage = $i18n.rt(common.backgrounds.listing)
    return
  }

  const entry = $i18n.tm(`consultants.${slug}`) as unknown as ConsultantMessages | undefined

  if (!entry?.info) return

  const background = isScanPage ? entry.scanBackground : entry.background
  const fallback = isScanPage ? common.backgrounds.scan : common.backgrounds.consultant
  to.meta.bgImage = $i18n.rt(background || fallback)
})
