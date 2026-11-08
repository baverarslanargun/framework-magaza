<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
usePageMeta('Addresses', 'Manage your delivery addresses.')
const { data, error, status, refresh } = await useAddresses()
</script>

<template>
  <section class="stack">
    <h1>Addresses</h1>
    <DataStatus :pending="status === 'pending'" :error="!!error" @retry="refresh()">
      <AddressBook :items="data" @change="data = $event" />
    </DataStatus>
  </section>
</template>
