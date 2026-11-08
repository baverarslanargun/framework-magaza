<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageMeta('Create account', 'Create account for your Framework account.')
</script>

<template>
  <AccountForm mode="register" />
</template>
