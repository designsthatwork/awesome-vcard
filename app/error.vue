<template>
  <NuxtLayout>
    <div class="text-center max-w-2xl mx-auto p-6">
      <h1 class="text-4xl md:text-6xl font-bold text-white mb-6">
        {{ $t('ui.error.title') }}
      </h1>
      <div
        role="alert"
        class="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-8"
      >
        <p class="text-xl text-white mb-2 font-medium">
          {{ error.statusCode === 404 ? $t('ui.error.notFound') : $t('ui.error.generic') }}
        </p>
        <p
          v-if="error.message"
          class="text-gray-200"
        >
          {{ error.message }}
        </p>
      </div>
      <button
        class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent-base)]"
        @click="handleError"
      >
        {{ $t('ui.error.backHome') }}
      </button>
    </div>
  </NuxtLayout>
</template>

<script lang="ts" setup>
import type { NuxtError } from 'nuxt/app';

const props = defineProps({
  error: {
    type: Object as () => NuxtError,
    default: () => ({} as NuxtError),
  },
});

const handleError = () => clearError({ redirect: '/' });

onMounted (() => {
  console.error(props.error)
})
</script>
