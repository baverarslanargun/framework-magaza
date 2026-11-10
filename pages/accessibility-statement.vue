<script setup lang="ts">
usePageMeta('Our Commitment to Accessibility', 'Find keyboard navigation tips and report an accessibility issue.')
const sections = [
  ['Keyboard navigation', 'Use Tab and Shift + Tab to move through links and controls. Enter opens links, Space toggles a choice and Escape closes a dialog. Use the skip link to go to the main section.'],
  ['Motion and display', 'Videos have playback controls. A reduced motion preference prevents automatic playback. The mobile menu and filters open in separate panels.'],
  ['Report a barrier', 'Choose Accessibility in the contact form. Include the page, the control and the steps that led to the problem. The form demonstrates the process and keeps the message on your device.'],
]
</script>

<template>
  <PolicyPage title="Our Commitment to Accessibility" :sections="sections">
    <NuxtLink class="link" to="/contact-us?topic=accessibility#request">Report an accessibility issue</NuxtLink>
  </PolicyPage>
</template>
