<script setup lang="ts">
definePageMeta({ alias: '/password/recover', layout: 'auth', middleware: 'guest' })
usePageMeta('Reset your password', 'Reset your password for your Framework account.')
</script>

<template>
  <AccountForm mode="reset" />
</template>
