<template>
  <section
    class="w-full max-w-md md:max-w-[1288px] md:min-h-[528px] bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row transition-all duration-300 hover:shadow-white/5"
    aria-labelledby="profile-heading"
  >
    <!-- Language Switcher -->
    <div class="absolute top-4 right-8 md:top-8 md:right-16 z-20">
      <LanguageSwitcher />
    </div>
    <!-- Profile Section -->
    <header class="w-full md:w-5/12 p-10 md:p-18 flex flex-col bg-white/5 justify-center relative group">
      <div
        class="relative w-32 h-32 md:w-42 md:h-42 rounded-full overflow-hidden bg-[var(--avatar-bg)] hover:bg-[var(--accent-soft)] border-4 border-white/30 shadow-lg mb-6 group-hover:scale-105 transition-all duration-300"
      >
        <!-- Profile Image -->
        <NuxtImg
          :src="consultant.photo"
          :alt="info.name + ' - ' + info.title"
          class="w-full h-full object-cover"
          sizes="sm:128px md:168px lg:168px"
          :width="168"
          :height="168"
          format="webp"
          quality="80"
          loading="lazy"
        />
      </div>
      <span
        id="profile-heading"
        class="text-2xl font-black text-white mb-2 block"
      >
        {{ info.name }}
      </span>
      <h1 class="text-[var(--accent-soft)] font-extrabold tracking-wider uppercase mb-4">
        {{ info.title }}
      </h1>
      <p class="text-lg font-semibold">
        {{ info.summary }}
      </p>
    </header>

    <!-- Content & Actions Section -->
    <div class="w-full md:w-7/12 p-10 md:p-18 flex flex-col justify-center">
      <nav
        class="grid gap-6 grid-cols-1 lg:grid-cols-2"
        :aria-label="t('a11y.contactInfo')"
      >
        <a
          v-for="cta in resolvedCtas"
          :key="cta.id"
          :href="cta.url"
          :target="cta.target || '_self'"
          :rel="cta.target === '_blank' ? 'noopener noreferrer' : null"
          :download="cta.download ? '' : null"
          class="flex items-center justify-center gap-1 md:gap-2 px-5 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
          :aria-label="cta.id === 'vcf' ? saveContactLabel : cta.ariaLabel"
        >
          <!-- eslint-disable vue/no-v-html -->
          <div
            v-if="cta.icon.type === 'svg'"
            class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[var(--accent-base)]/20 text-[var(--accent-icon)] group-hover:bg-[var(--accent-base)] group-hover:text-white"
            aria-hidden="true"
            v-html="cta.icon.value"
          />
          <!-- eslint-enable vue/no-v-html -->
          <img
            v-else-if="cta.icon.type === 'image'"
            :src="cta.icon.value"
            class="flex-shrink-0 w-8 h-8 object-contain"
            alt=""
            aria-hidden="true"
          >
          <span class="text-white font-medium text-normal">{{ cta.title }}</span>
        </a>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
import { LOCALE_ASSET_SUFFIXES } from '~~/lib/consultant-settings'

definePageMeta({ middleware: 'consultant-background' })

const { consultant, i18nKey, ctas, t, rt, locale } = useConsultant()
const common = useCommonSettings()

interface ResolvedCta {
  id: string
  title: string
  url: string
  target: string | null
  ariaLabel: string
  icon: {
    type: 'svg' | 'image' | 'none'
    value: string
  }
  download?: boolean
}

// The Save Contact button has no `url` in the i18n JSON: it always points at
// the vCard generated for this consultant and locale.
const vcfPath = computed(() => {
  const suffix = LOCALE_ASSET_SUFFIXES[locale.value as keyof typeof LOCALE_ASSET_SUFFIXES] ?? 'en'
  return `/vcf/${consultant.value.slug}-${suffix}.vcf`
})

// `tm()` returns raw strings on the server but precompiled message objects on
// the client. `rt()` resolves both, including vue-i18n escapes such as
// `{'@'}` in mailto URLs. Without resolving `id`, the `id === 'vcf'` checks
// fail after hydration and `url` stays undefined.
const resolveMessage = (value: unknown): string =>
  value ? String(rt(value as never)).trim() : ''

// A CTA icon can be inline SVG markup, an image URL/local path, or empty.
// Empty icons render no element so the button becomes text-only. Icons use a
// string fast path because `rt()` warns about HTML inside messages.
const resolvedCtas = computed<ResolvedCta[]>(() =>
  ctas.value.map((cta) => {
    const id = resolveMessage(cta.id)
    const rawIcon = cta.icon as unknown
    const icon = typeof rawIcon === 'string' ? rawIcon.trim() : resolveMessage(rawIcon)
    const target = resolveMessage(cta.target)

    return {
      id,
      title: resolveMessage(cta.title),
      url: id === 'vcf' ? vcfPath.value : resolveMessage(cta.url),
      target: target || null,
      ariaLabel: resolveMessage(cta.ariaLabel),
      download: cta.download,
      icon: icon
        ? { type: icon.startsWith('<') ? 'svg' : 'image', value: icon }
        : { type: 'none', value: '' },
    }
  }),
)

const info = computed(() => ({
  name: t(`${i18nKey.value}.info.name`),
  title: t(`${i18nKey.value}.info.title`),
  summary: t(`${i18nKey.value}.content.executiveSummary`),
}))

const saveContactLabel = computed(() => t(`${i18nKey.value}.a11y.saveContact`))

const localePath = useLocalePath()
const siteConfig = useSiteConfig()
const baseUrl = process.dev ? 'http://localhost:8080/' : siteConfig.url
const localizedPath = localePath(`/consultant/${consultant.value.slug}/`)
const normalizedPath = localizedPath.endsWith('/') ? localizedPath : `${localizedPath}/`
const localizedUrl = new URL(normalizedPath, baseUrl).toString()
const ogImage = new URL(consultant.value.photo, baseUrl).toString()

// Schema.org markup and Social Media Tags
const schemaData = computed(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: t(`${i18nKey.value}.info.name`),
    jobTitle: t(`${i18nKey.value}.info.title`),
    description: t(`${i18nKey.value}.meta.description`),
    email: t(`${i18nKey.value}.info.email`),
    telephone: `${t(`${i18nKey.value}.info.prefix`)}${t(`${i18nKey.value}.info.mobile`)}`,
    image: ogImage,
    url: localizedUrl,
    worksFor: {
      '@type': 'Organization',
      name: common.value.branding.name,
    },
    sameAs: [
      common.value.branding.website,
    ],
    knowsAbout: t(`${i18nKey.value}.content.expertise`),
  },
])

// Merge SEO meta with schema
useSeoMeta({
  title: () => t(`${i18nKey.value}.meta.title`),
  description: () => t(`${i18nKey.value}.meta.description`),
  // Open Graph / Facebook
  ogTitle: () => t(`${i18nKey.value}.meta.title`),
  ogDescription: () => t(`${i18nKey.value}.meta.description`),
  ogImage,
  ogImageAlt: () => `${info.value.name} - ${info.value.title}`,
  ogUrl: localizedUrl,
  ogType: 'profile',
  ogSiteName: () => common.value.branding.name,

  // Twitter
  twitterCard: 'summary_large_image',
  twitterTitle: () => t(`${i18nKey.value}.meta.title`),
  twitterDescription: () => t(`${i18nKey.value}.meta.description`),
  twitterImage: ogImage,
  twitterImageAlt: () => `${info.value.name} - ${info.value.title}`,
  // twitterSite: '@YourBusiness',
})

// Add schema to head with unique key to avoid conflicts
useHead(() => ({
  script: [
    {
      key: 'custom-schema',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(schemaData.value, null, 0),
    },
  ],
}))
</script>
