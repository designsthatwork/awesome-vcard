import type { ConsultantContent, ConsultantCta, ConsultantMessages } from '~~/lib/consultants'

export type { ConsultantCta }

/**
 * Resolves the current /consultant/<slug>/ route against the i18n JSON files.
 * All consultant settings and copy live under `consultants.<slug>`, so the
 * current locale's messages are the single runtime source of truth.
 */
export function useConsultant() {
  const route = useRoute()
  const { t, tm, rt, locale } = useI18n()
  const slug = computed(() => String(route.params.slug ?? ''))
  const i18nKey = computed(() => `consultants.${slug.value}`)

  // `tm` is locale-dependent, so read `locale` to keep this computed reactive
  // when the visitor switches language.
  const entry = computed(() => {
    void locale.value
    const messages = tm(i18nKey.value) as unknown as ConsultantMessages | undefined
    return messages?.info ? messages : undefined
  })

  if (!entry.value) {
    throw createError({
      statusCode: 404,
      statusMessage: `Consultant not found: ${slug.value}`,
      fatal: true,
    })
  }

  const consultant = computed<ConsultantContent>(() => {
    const settings = entry.value!
    return {
      slug: slug.value,
      default: settings.default,
      order: settings.order,
      photo: rt(settings.photo),
      background: rt(settings.background),
      scanBackground: rt(settings.scanBackground),
    }
  })

  const ctas = computed(() => (entry.value?.ctas ?? []) as unknown as ConsultantCta[])

  return {
    consultant,
    slug,
    i18nKey,
    ctas,
    t,
    rt,
    locale,
  }
}
