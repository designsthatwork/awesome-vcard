<template>
  <section
    class="w-full max-w-md md:max-w-[1288px]"
    aria-labelledby="directory-heading"
  >
    <!-- Language Switcher -->
    <div class="absolute top-4 right-8 md:top-8 md:right-16 z-20">
      <LanguageSwitcher />
    </div>

    <header class="text-center mb-8 md:mb-14">
      <h1
        id="directory-heading"
        class="text-3xl md:text-5xl font-black mb-3"
      >
        {{ t('consultantDirectory.heading') }}
      </h1>
      <p class="text-white/80 text-sm md:text-lg max-w-xl md:max-w-2xl mx-auto">
        {{ t('consultantDirectory.intro') }}
      </p>
    </header>

    <ul
      class="grid gap-6 md:gap-12"
      :aria-label="t('consultantDirectory.a11y.list')"
    >
      <li
        v-for="person in people"
        :key="person.slug"
      >
        <NuxtLink
          :to="person.path"
          class="group flex w-full max-w-md md:max-w-[1288px] flex-col items-start md:flex-row md:items-center rounded-2xl md:rounded-3xl border border-white/20 bg-white/10 p-6 md:p-9 shadow-lg transition-all duration-200 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
          :aria-label="t('consultantDirectory.a11y.viewProfile', { name: person.name })"
        >
          <NuxtImg
            :src="person.photo"
            :alt="`${person.name} - ${person.title}`"
            class="w-20 h-20 md:w-40 md:h-40 mb-4 md:mb-0 md:mr-16 rounded-full object-cover border-4 border-white/30 flex-shrink-0 bg-[var(--avatar-bg)] group-hover:scale-105 transition-transform duration-200"
            sizes="160px"
            :width="160"
            :height="160"
            format="webp"
            quality="80"
            loading="lazy"
          />
          <div class="min-w-0">
            <h2 class="text-xl md:text-4xl font-bold">
              {{ person.name }}
            </h2>
            <p class="text-[var(--accent-soft)] font-extrabold tracking-wider uppercase text-sm md:text-lg mb-2 md:mb-4">
              {{ person.title }}
            </p>
            <p class="text-white/85 text-sm md:text-xl max-w-3xl">
              {{ person.uspSummary }}
            </p>
          </div>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'consultant-background' })

interface DirectoryEntry {
  order?: number
  photo: string
  info: {
    name: string
    title: string
  }
  content: {
    uspSummary: string
  }
}

const { t, tm, rt, locale } = useI18n()
const localePath = useLocalePath()

const localizedConsultantPath = (slug: string) => {
  const path = localePath(`/consultant/${slug}/`)
  return path.endsWith('/') ? path : `${path}/`
}

// `tm` is locale-dependent, so read `locale` to keep this computed reactive
// when the visitor switches language.
const people = computed(() => {
  void locale.value
  const entries = (tm('consultants') ?? {}) as unknown as Record<string, DirectoryEntry>

  return Object.entries(entries)
    .map(([slug, entry]) => ({
      slug,
      path: localizedConsultantPath(slug),
      order: entry.order ?? Number.MAX_SAFE_INTEGER,
      photo: rt(entry.photo),
      name: rt(entry.info.name),
      title: rt(entry.info.title),
      uspSummary: rt(entry.content.uspSummary),
    }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
})

useSeoMeta({
  title: () => t('consultantDirectory.meta.title'),
  description: () => t('consultantDirectory.meta.description'),
  ogTitle: () => t('consultantDirectory.meta.title'),
  ogDescription: () => t('consultantDirectory.meta.description'),
  ogType: 'website',
  twitterTitle: () => t('consultantDirectory.meta.title'),
  twitterDescription: () => t('consultantDirectory.meta.description'),
})
</script>
