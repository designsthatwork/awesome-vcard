<template>
  <div
    class="min-h-screen w-full relative overflow-x-hidden font-sans text-white"
    :style="{ ...themeVars, backgroundColor: common.colors.backgroundFallback }"
  >
    <!-- Full-page loading overlay: shown from first paint, hidden once the app
         is interactive. The no-JS fallback is a stylesheet loaded from a
         <noscript> link (Vue rejects <style> tags in component templates). -->
    <noscript>
      <link rel="stylesheet" href="/css/no-js.css">
    </noscript>
    <div
      v-if="loadingOverlay"
      id="page-loading-overlay"
      class="fixed inset-0 z-[60] flex items-center justify-center transition-opacity duration-300"
      :class="overlayFading ? 'opacity-0 pointer-events-none' : 'opacity-100'"
      :style="{ backgroundColor: common.colors.backgroundFallback }"
      aria-hidden="true"
    >
      <div class="flex flex-col items-center gap-4">
        <img
          :src="common.branding.logo"
          class="h-16 opacity-90"
          alt=""
          aria-hidden="true"
        >
        <div class="h-10 w-10 animate-spin rounded-full border-[3px] border-white/25 border-t-white" />
      </div>
    </div>

    <!-- Skip to main content link for keyboard users -->
    <a 
      href="#main-content" 
      class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white text-indigo-900 px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-[var(--accent-base)]"
    >
      {{ $t('a11y.skipToMainContent') }}
    </a>
    
    <!-- Background Image -->
    <div
      class="absolute inset-0 z-0"
      role="img"
      :aria-label="$t('a11y.backgroundImage')"
      :style="{ backgroundColor: common.colors.backgroundFallback }"
    >
      <NuxtImg
        v-if="bgImage"
        :key="bgImage"
        :src="bgImage" 
        alt="" 
        class="w-full h-full object-cover transition-opacity duration-1000 ease-out"
        :class="imgLoaded ? 'opacity-100' : 'opacity-0'"
        format="webp"
        loading="lazy"
        sizes="sm:100vw md:100vw lg:100vw"
        :width="1920"
        :height="1080"
        quality="75"
        @load="setImageLoaded"
      />
      <!-- Overlay -->
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" />
    </div>

    <!-- Main Content -->
    <main
      id="main-content"
      class="relative z-10 min-h-screen flex flex-col items-center [justify-content:safe_center] p-6 sm:p-12 lg:p-24"
    >
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

const { locales } = useI18n()
const common = useCommonSettings()

// Expose the shared palette as CSS variables so pages can reference it with
// Tailwind arbitrary values, e.g. text-[var(--accent-soft)].
const themeVars = computed(() => ({
  '--color-primary': common.value.colors.primary,
  '--accent-base': common.value.colors.accents.base,
  '--accent-soft': common.value.colors.accents.soft,
  '--accent-icon': common.value.colors.accents.icon,
  '--avatar-bg': common.value.colors.avatarBackground,
}))

const i18nHead = useLocaleHead({
  seo: true
})

useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang,
    dir: i18nHead.value.htmlAttrs?.dir as "ltr" | "rtl" | "auto" | undefined
  },
  link: i18nHead.value.link?.filter(link => {
    const supportedHreflangs = locales.value.map(l => (l as { language?: string; code: string }).language || (l as { code: string }).code)
    const hreflang = 'hreflang' in link ? link.hreflang : undefined
    return (hreflang && supportedHreflangs.includes(hreflang)) || hreflang === 'x-default'
  })?.map(link => {
    if (link.href && typeof link.href === 'string') {
      return {
        ...link,
        href: link.href.replace(/\/?$/, '/')
      }
    }
    return link
  }),
  meta: i18nHead.value.meta
}))

const imgLoaded = ref(false)

// Full-page loading overlay (prerendered so it covers the first paint).
// Fades out as soon as the app is interactive, i.e. hydration complete.
const loadingOverlay = ref(true)
const overlayFading = ref(false)

onMounted(() => {
  requestAnimationFrame(() => {
    // double rAF guarantees one full paint of the spinner before the fade starts
    requestAnimationFrame(() => {
      overlayFading.value = true
      setTimeout(() => { loadingOverlay.value = false }, 350)
    })
  })
})

const route = useRoute()
// No image configured (empty string) leaves the fallback colour visible.
const bgImage = computed(() => (route.meta.bgImage as string | undefined) ?? '')

watch(bgImage, () => { imgLoaded.value = false })

const setImageLoaded = () => {
  setTimeout(() => {
    imgLoaded.value = true
  }, 100)
}
</script>
