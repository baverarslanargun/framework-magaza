<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
definePageMeta({ layout: 'account', middleware: 'auth' })
usePageMeta('My account', 'Manage your Framework profile and orders.')
const auth = useAuthStore()
</script>

<template>
  <section class="stack">
    <h1>My account</h1>
    <p>{{ auth.user?.name }}</p>
    <p>{{ auth.user?.email }}</p>
    <NuxtLink to="/marketplace" class="link">Continue shopping</NuxtLink>
  </section>
</template>
