<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageMeta('Reset your password', 'Reset your password for your Framework account.')
</script>

<template>
  <AccountForm mode="reset" />
</template>
