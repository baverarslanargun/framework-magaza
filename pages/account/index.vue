<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
usePageMeta('My account', 'Manage your Framework profile and orders.')
</script>

<template>
  <section class="stack">
    <h1>My account</h1>
    <ProfileForm />
    <NuxtLink to="/marketplace" class="link">Continue shopping</NuxtLink>
  </section>
</template>
