import {
  resolveCommonSettings,
  type ConsultantCommon,
} from '~~/lib/consultant-settings'

/**
 * Resolves the shared `common` settings block from the current locale's i18n
 * messages. The block holds colours, branding and default backgrounds; values
 * are repeated in every locale file so switching language does not change them.
 */
export function useCommonSettings() {
  const { tm, rt, locale } = useI18n()

  // `tm` is locale-dependent, so read `locale` to keep this computed reactive
  // when the visitor switches language.
  return computed(() => {
    void locale.value
    const common = resolveCommonSettings(tm('common') as unknown as ConsultantCommon | undefined)

    return {
      branding: {
        logo: rt(common.branding.logo),
        name: rt(common.branding.name),
        website: rt(common.branding.website),
      },
      colors: {
        primary: rt(common.colors.primary),
        accents: {
          base: rt(common.colors.accents.base),
          soft: rt(common.colors.accents.soft),
          icon: rt(common.colors.accents.icon),
        },
        avatarBackground: rt(common.colors.avatarBackground),
        backgroundFallback: rt(common.colors.backgroundFallback),
      },
      backgrounds: {
        listing: rt(common.backgrounds.listing),
        consultant: rt(common.backgrounds.consultant),
        scan: rt(common.backgrounds.scan),
      },
      pwa: {
        name: rt(common.pwa.name),
        shortName: rt(common.pwa.shortName),
        statusBarStyle: rt(common.pwa.statusBarStyle),
        appleTouchIcon: rt(common.pwa.appleTouchIcon),
        icons: common.pwa.icons.map((icon) => ({
          ...icon,
          src: rt(icon.src),
          sizes: rt(icon.sizes),
          type: rt(icon.type),
          purpose: rt(icon.purpose),
        })),
      },
    }
  })
}
