<script setup lang="ts">
import type { ModelDetail } from '~/types/model'

const props = defineProps<{ detail: ModelDetail }>()
const { region } = useRegion()
const selected = ref(props.detail.versions[0].slug)
const options = props.detail.versions.map(v => ({ label: v.product.title, value: v.slug }))
const current = computed(() => props.detail.versions.find(v => v.slug === selected.value) ?? props.detail.versions[0])
const product = computed(() => current.value.product)
</script>

<template>
  <section>
    <SectionTitle text="Specs" :dark="['desktop', 'laptop13pro'].includes(detail.model.slug)" />
    <div class="wrap section specs">
      <img :src="detail.model.specImage" :alt="detail.model.name">
      <div>
        <ChoiceSelect v-model="selected" label="Product" :options="options" />
        <dl>
          <div v-for="field in current.fields" :key="field.label">
            <dt>{{ field.label }}</dt>
            <dd><div v-for="(line, index) in field.lines" :key="index">{{ line }}</div></dd>
            <template v-if="field.label === 'Release Year'">
              <dt>Price</dt>
              <dd>Starting at <PriceText :amount="product.price" :region="region" /></dd>
              <dt>Assembly</dt>
              <dd>{{ product.slug.includes('-diy-') ? 'Build it yourself' : 'Ready to use' }}</dd>
            </template>
          </div>
        </dl>
        <NuxtLink class="btn" :to="product.model ? '/configure/' + product.model + '?product=' + selected : '/keyboard'">
          {{ product.model ? 'Configure this edition' : 'Shop now' }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
section { background: #f5f5f4; }
.specs { display: grid; gap: 32px; }
img { border-radius: 12px; width: min(100%, 430px); aspect-ratio: 1; object-fit: cover; }
.specs > div, label { min-width: 0; }
dl { margin-block: 36px; border-bottom: 1px solid #bbb; }
dl > div { display: grid; grid-template-columns: 2fr 3fr; }
dt, dd { border-top: 1px solid #bbb; padding-block: 20px; overflow-wrap: anywhere; }
dt { font-weight: 600; padding-right: 16px; }
@media (min-width: 900px) {
  .specs { grid-template-columns: 5fr 10fr; gap: 6%; align-items: start; }
  img { position: sticky; top: 180px; }
  dt, dd { padding-block: 40px; }
  dl > div { grid-template-columns: 1fr 1fr; }
}
</style>
