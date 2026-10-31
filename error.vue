<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
const title = computed(() => missing.value ? 'We couldn’t find this page' : 'This page didn’t load')
useSeoMeta({ title, robots: 'noindex' })
</script>

<template>
  <main class="error-page">
    <img src="/logo.svg" width="160" height="22" alt="Framework">
    <p>{{ error.statusCode }}</p>
    <h1>{{ title }}</h1>
    <p>{{ missing ? 'Check the address or go back to the home page.' : 'Check your connection and reload the page.' }}</p>
    <a v-if="!missing" href="">Try again</a>
    <a href="/" @click.prevent="clearError({ redirect: '/' })">Back to home</a>
  </main>
</template>

<style scoped>
.error-page { max-width: 720px; margin: 15vh auto; padding: 24px; }
img { filter: invert(1); margin-bottom: 48px; }
a { display: inline-block; margin: 24px 24px 0 0; }
</style>
