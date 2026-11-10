<script setup lang="ts">
usePageMeta('Privacy Policy', 'Learn what this demo stores in your browser and Firebase.')
const sections = [
  ['Your account', 'The sign-in form uses Firebase Authentication. Firestore holds your name, bag, addresses, favorites, reviews and demo orders under your account ID. Use sample information when trying the store.'],
  ['Data in this browser', 'The browser remembers your region, guest bag and saved configurations. The checkout tab remembers your selected address ID and delivery method. Sign out after using a shared device.'],
  ['Contact and payments', 'The contact and newsletter forms run locally. Neither sends a message. The checkout has two sample payment outcomes and never asks for a real card number.'],
]
</script>

<template>
  <PolicyPage title="Privacy Policy" :sections="sections">
    <section id="cookies" class="stack"><h2>Cookies and site storage</h2><p>Firebase remembers your session. Clearing site data removes browser preferences and signs you out on this device.</p></section>
  </PolicyPage>
</template>
