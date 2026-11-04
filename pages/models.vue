<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

const api = useCatalogApi()
const { data, error, status, refresh } = await useAsyncData('models', () => api<ComputerModel[]>('/models'))
usePageMeta('Explore models', 'Compare Framework laptops, desktop and accessories.')
</script>

<template>
  <main class="wrap section">
    <h1>Explore models</h1>
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data?.length" @retry="refresh()">
      <div class="models">
        <article v-for="model in data" :key="model.slug" class="stack">
          <NuxtLink :to="'/' + model.slug"><img :src="model.mobile" :alt="model.name"></NuxtLink>
          <h2>{{ model.name }}</h2>
          <p>{{ model.intro }}</p>
          <div class="row">
            <NuxtLink :to="'/' + model.slug" class="btn">Learn more</NuxtLink>
            <NuxtLink :to="'/' + model.slug + '?tab=specs'" class="link">See specs</NuxtLink>
          </div>
        </article>
      </div>
    </DataStatus>
  </main>
</template>

<style scoped>
.models { margin-top: 32px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); gap: 56px 24px; }
img { aspect-ratio: 4 / 3; width: 100%; object-fit: cover; border-radius: 12px; }
.row { margin-top: auto; }
</style>
