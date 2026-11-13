<script setup lang="ts">
const { regions, region, language, change } = useRegion()
const selected = ref(region.value)
const preference = ref(language.value)
const languages = computed(() => countryLanguages(selected.value.code))
const french = computed(() => preference.value === 'French')
const german = computed(() => preference.value === 'German')
const route = useRoute()
const previous = computed(() => {
  const from = route.query.from
  if (typeof from !== 'string' || !/^\/[a-z\d][a-z\d\-/?&=.,%_]*$/i.test(from)) return '/'
  return from
})
usePageMeta('Choose Location and Language', 'Choose a country, region and language for this store.')

watch(region, (item) => {
  selected.value = item
  preference.value = language.value
})
watch(language, value => { preference.value = value })
watch(selected, () => {
  if (!languages.value.includes(preference.value)) preference.value = 'English'
})

function save() {
  change(selected.value.code, preference.value)
  return navigateTo(previous.value)
}
</script>

<template>
  <main class="store-form">
    <div :lang="french ? 'fr' : german ? 'de' : 'en'">
      <h1>{{ french ? 'Choisir le pays et la langue' : german ? 'Land und Sprache wählen' : 'Choose Location and Language' }}</h1>
      <form @submit.prevent="save">
        <LocationSelect v-model="selected" :options="regions" :label="french ? 'Pays ou région' : german ? 'Land oder Region' : 'Country or Region'" />
        <label>
          {{ french ? 'Langue' : german ? 'Sprache' : 'Language' }}
          <select v-model="preference">
            <option v-for="option in languages" :key="option">{{ option }}</option>
          </select>
          <AppIcon name="expand_more" :size="20" />
        </label>
        <div class="actions">
          <AppButton type="submit">{{ french ? 'Enregistrer et continuer' : german ? 'Speichern und weiter' : 'Save & Continue' }}</AppButton>
          <NuxtLink :to="previous" class="btn outline">{{ french ? 'Annuler' : german ? 'Abbrechen' : 'Cancel' }}</NuxtLink>
        </div>
        <small v-if="preference !== 'English'">This demo saves your language preference. Product pages are in English.</small>
      </form>
    </div>
  </main>
</template>

<style scoped>
h1 { font-size: 1.5rem; line-height: 32px; border-bottom: 1px solid #ddd; padding-bottom: 24px; }
form { max-width: 384px; margin-top: 64px; display: grid; gap: 24px; }
label { font-size: .75rem; line-height: 16px; position: relative; text-indent: 12px; }
select { display: block; appearance: none; width: 100%; height: 45px; border: 1px solid #ccc; background: white; padding: 10px 18px; border-radius: 8px; font-size: .875rem; margin-top: 4px; text-indent: 0; }
label span { position: absolute; right: 12px; bottom: 12px; pointer-events: none; text-indent: 0; }
.actions { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
@media (min-width: 768px) {
  h1 { font-size: 2.25rem; line-height: 45px; }
  .actions { flex-direction: row; flex-wrap: wrap; }
}
</style>
