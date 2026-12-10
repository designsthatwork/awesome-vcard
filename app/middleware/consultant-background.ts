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
 *
 * It runs on the consultant directory (`/` and `/zh-sg/`), the vCard pages and
 * the scan pages. Only those pages opt in with `definePageMeta`, so a missing
 * `slug` param means "this is the directory".
 */
export default defineNuxtRouteMiddleware((to) => {
  const { $i18n } = useNuxtApp()
  const common = resolveCommonSettings($i18n.tm('common') as unknown as ConsultantCommon | undefined)
  const slug = typeof to.params.slug === 'string' ? to.params.slug : ''
  const isScanPage = to.path.replace(/\/$/, '').endsWith('/scan')

  if (!slug) {
    // The consultant directory: / and /zh-sg/
    to.meta.bgImage = $i18n.rt(common.backgrounds.listing)
    return
  }

  const entry = $i18n.tm(`consultants.${slug}`) as unknown as ConsultantMessages | undefined

  if (!entry?.info) return

  const background = isScanPage ? entry.scanBackground : entry.background
  const fallback = isScanPage ? common.backgrounds.scan : common.backgrounds.consultant
  to.meta.bgImage = $i18n.rt(background || fallback)
})
