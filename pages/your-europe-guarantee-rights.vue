<script setup lang="ts">
import languages from '~/data/notices/languages.json'
usePageMeta('Your Europe Guarantee Rights', 'Find the original European guarantee information.')
const sections: string[][] = []
</script>

<template>
  <PolicyPage title="Your Europe Guarantee Rights" :sections="sections">
    <img src="/info/guarantee.avif" width="888" height="1256" alt="EU harmonised notice on the legal guarantee of conformity">
    <a href="https://frame.work/fr/en/your-europe-guarantee-rights" target="_blank" rel="noopener noreferrer">Open the original notice</a>
    <p>For more information about your rights, choose a language on the Your Europe website.</p>
    <table>
      <thead><tr><th scope="col">Language</th><th scope="col">Website</th></tr></thead>
      <tbody>
        <tr v-for="item in languages" :key="item.url">
          <th scope="row">{{ item.language }}</th>
          <td><a class="link" :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.text }}</a></td>
        </tr>
      </tbody>
    </table>
  </PolicyPage>
</template>

<style scoped>
img { height: auto; }
table { width: 100%; border-collapse: collapse; text-align: left; table-layout: fixed; }
th, td { border: 1px solid var(--line); padding: 12px; overflow-wrap: anywhere; }
th:first-child { width: 36%; }
</style>
