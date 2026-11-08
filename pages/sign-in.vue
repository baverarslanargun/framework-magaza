<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageMeta('Sign in', 'Sign in for your Framework account.')
</script>

<template>
  <AccountForm mode="login" />
</template>
