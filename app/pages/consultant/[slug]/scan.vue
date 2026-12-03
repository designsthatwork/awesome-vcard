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
    </header>

    <!-- QR Code Section -->
    <div class="w-full md:w-7/12 p-10 md:p-18 flex flex-col justify-center items-center">
      <div class="relative w-full aspect-square">
        <!-- Pre-rendered at build time by modules/consultant-generator.ts -->
        <img
          :src="qrSvgSrc"
          :alt="t(`${i18nKey}.a11y.qrCode`)"
          class="absolute inset-0 p-2 bg-white rounded-2xl shadow-lg w-full h-full object-contain"
        >
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'consultant-background' })

const { consultant, slug, i18nKey, t, locale } = useConsultant()
const common = useCommonSettings()
const info = computed(() => ({
  name: t(`${i18nKey.value}.info.name`),
  title: t(`${i18nKey.value}.info.title`),
}))

const assetSuffix = computed(() => (locale.value === 'zh-sg' ? 'zh' : 'en'))

// QR code pointing to the consultant's localized vCard page.
// Pre-rendered as a static SVG during build by modules/consultant-generator.ts
const qrSvgSrc = computed(() => `/images/qr/${slug.value}-${assetSuffix.value}.svg`)

const localePath = useLocalePath()
const siteConfig = useSiteConfig()
const baseUrl = process.dev ? 'http://localhost:8080/' : siteConfig.url
const localizedPath = localePath(`/consultant/${consultant.value.slug}/scan/`)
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

// Add to Home Screen support (this page only)
const manifestHref = computed(() => `/manifest-scan-${slug.value}-${assetSuffix.value}.webmanifest`)

// One worker per locale, hosted inside its scope directory so the browser
// limits control to /consultant/ or /zh-sg/consultant/ instead of the whole
// origin. No explicit `scope` is needed: the default is the script's directory.
const swPath = computed(() => (assetSuffix.value === 'zh'
  ? '/zh-sg/consultant/sw.js'
  : '/consultant/sw.js'))

const swScope = computed(() => (assetSuffix.value === 'zh'
  ? '/zh-sg/consultant/'
  : '/consultant/'))

// Register the scan-page service worker — required for PWA installability.
// Also removes the legacy root-scoped /sw-scan.js registration if present.
onMounted(async () => {
  if (!('serviceWorker' in navigator)) return

  try {
    const registrations = await navigator.serviceWorker.getRegistrations()
    await Promise.all(
      registrations
        .filter((registration) => {
          const script = registration.active?.scriptURL
            || registration.waiting?.scriptURL
            || registration.installing?.scriptURL
            || ''
          return new URL(script, location.origin).pathname === '/sw-scan.js'
        })
        .map((registration) => registration.unregister()),
    )

    await navigator.serviceWorker.register(swPath.value, { scope: swScope.value })
  } catch {
    // Registration is best-effort; the page still works without offline support.
  }
})

// Add schema to head with unique key to avoid conflicts
useHead(() => ({
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'theme-color', content: common.value.colors.primary },
    { name: 'mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-status-bar-style', content: common.value.pwa.statusBarStyle },
    { name: 'apple-mobile-web-app-title', content: common.value.pwa.name },
  ],
  link: [
    { rel: 'manifest', href: manifestHref.value },
    { rel: 'apple-touch-icon', href: common.value.pwa.appleTouchIcon },
    {
      rel: 'icon',
      type: common.value.pwa.icons[0]?.type || 'image/png',
      sizes: common.value.pwa.icons[0]?.sizes || '192x192',
      href: common.value.pwa.icons[0]?.src || '/icons/icon-192.png',
    },
  ],
  script: [
    {
      key: 'custom-schema',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(schemaData.value, null, 0),
    },
  ],
}))
</script>

<style scoped>
h1:lang(zh) {
  font-size: 1.3rem;
  line-height: 2rem;
}
</style>
