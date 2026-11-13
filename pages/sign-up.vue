<script setup lang="ts">
definePageMeta({ alias: '/signup', layout: 'auth', middleware: 'guest' })
usePageMeta('Create account', 'Create account for your Framework account.')
</script>

<template>
  <AccountForm mode="register" />
</template>
