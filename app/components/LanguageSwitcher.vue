<template>
  <div class="relative">
    <button 
      class="flex items-center space-x-2 px-3 py-2 text-normal font-medium text-white hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-md" 
      :aria-label="$t('a11y.selectLanguage')"
      @click="toggleLanguage"
    >
      <svg
        class="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
        />
      </svg>
      <span>{{ nextLocale.name }}</span>
    </button>
  </div>
</template>

<script setup>
import { withTrailingSlash } from 'ufo'

const { locale: currentLocaleCode, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const nextLocale = computed(() => {
  const currentCode = currentLocaleCode.value
  const otherLocale = locales.value.find(locale => locale.code !== currentCode)
  return otherLocale
})

const toggleLanguage = () => {
  if (nextLocale.value) {
    const target = switchLocalePath(nextLocale.value.code)
    navigateTo(withTrailingSlash(target))
  }
}
</script>
