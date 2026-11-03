<script setup lang="ts">
import type { Suggestion } from '~/types/api'

const props = defineProps<{ initial?: string }>()
const emit = defineEmits<{ search: [value: string] }>()
const api = useCatalogApi()
const input = ref(props.initial || '')
const active = ref(false)
const suggestions = ref<Suggestion[]>([])
const failed = ref(false)
const box = ref<HTMLElement>()

watch(() => props.initial, value => { input.value = value || '' })
watch(input, (value, _old, onCleanup) => {
  failed.value = false
  suggestions.value = []
  if (value.trim().length < 2) return
  const controller = new AbortController()
  const timer = setTimeout(async () => {
    try {
      suggestions.value = await api<Suggestion[]>('/suggestions', {
        query: { q: value }, signal: controller.signal,
      })
    } catch {
      if (!controller.signal.aborted) failed.value = true
    }
  }, 250)
  onCleanup(() => {
    clearTimeout(timer)
    controller.abort()
  })
})

function submit() {
  active.value = false
  emit('search', input.value.trim())
}

function blur(event: FocusEvent) {
  if (!box.value?.contains(event.relatedTarget as Node)) active.value = false
}
</script>

<template>
  <div ref="box" class="search" @focusin="active = true" @focusout="blur" @keydown.esc="active = false">
    <SearchBar v-model="input" @submit="submit" />
    <div v-if="active && (suggestions.length || failed)" class="suggestions">
      <p v-if="failed">Suggestions couldn’t load. Press Enter to search.</p>
      <NuxtLink v-for="match in suggestions" :key="match.slug" :to="'/products/' + match.slug">
        <img :src="match.image" width="44" height="48" alt="">
        {{ match.title }}
      </NuxtLink>
      <button class="link" @click="submit">See all results</button>
    </div>
  </div>
</template>

<style scoped>
.search { position: relative; }
.suggestions {
  position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 4;
  max-height: 52vh; overflow-y: auto;
  padding: 8px; background: white; border: 1px solid #ccc; border-radius: 8px; font-size: .875rem;
}
a { display: flex; gap: 12px; align-items: center; text-decoration: none; padding: 8px; }
a:hover { background: var(--wash); }
img { flex: none; border-radius: 4px; }
button { padding: 12px; }
</style>
