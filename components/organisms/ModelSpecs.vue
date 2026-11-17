<script setup lang="ts">
import type { ModelDetail } from '~/types/model'

const props = defineProps<{ detail: ModelDetail; configurationLink: string }>()
const route = useRoute()
const { region } = useRegion()
const current = computed(() =>
  props.detail.versions.find(v => v.slug === route.query.slug) ?? props.detail.versions[0])
const product = computed(() => current.value.product)
const descriptions: Record<string, string> = {
  laptop12: 'Available in Intel® Core™ processors.',
  laptop13: 'Available with the latest AMD Ryzen™ AI 300 Series processors.',
  laptop16: 'Available with the latest AMD Ryzen™ AI 300 Series processors.',
  desktop: 'Available with the latest AMD Ryzen™ AI Max PRO 400 Series processors.',
}

function select(event: Event) {
  const slug = (event.target as HTMLSelectElement).value
  return navigateTo({ path: route.path, query: { ...route.query, slug } })
}
</script>

<template>
  <section class="specs" :class="{ dark: ['desktop', 'laptop13pro'].includes(detail.model.slug) }">
    <div class="wrap layout">
      <figure>
        <img :src="detail.model.specImage" :alt="detail.model.name">
        <figcaption>{{ descriptions[detail.model.slug] }}</figcaption>
      </figure>
      <div>
        <h2>Specs</h2>
        <label v-if="detail.versions.length > 1">
          <span class="sr-only">Product</span>
          <select :value="current.slug" aria-label="Product" @change="select">
            <option v-for="version in detail.versions" :key="version.slug" :value="version.slug">
              {{ version.product.title }}
            </option>
          </select>
          <span aria-hidden="true">{{ product.title }}</span>
          <AppIcon name="expand_more" :size="20" />
        </label>
        <dl>
          <template v-for="field in current.fields" :key="field.label">
            <div>
              <dt>{{ field.label }}</dt>
              <dd><p v-for="(line, index) in field.lines" :key="index">{{ line }}</p></dd>
            </div>
            <div v-if="field.label === 'Release Year'">
              <dt>Price</dt>
              <dd>Starting at <PriceText :amount="product.price" :region="region" /></dd>
            </div>
          </template>
        </dl>
        <NuxtLink class="btn" :to="product.model ? configurationLink : '/keyboard'">
          {{ product.model ? 'Configure this edition' : 'Shop now' }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.specs { background: var(--wash); padding-block: 48px 96px; }
.dark { background: #101010; color: white; }
figure { display: none; }
h2 { margin-bottom: 48px; }
label { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 16px; min-height: 46px; border-radius: 8px; border: 1px solid #ddd; background: white; color: #222; position: relative; }
select { opacity: 0; position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
label:focus-within { outline: 3px solid var(--blue); outline-offset: 3px; }
dl, label, figcaption { font-size: 14px; line-height: 21px; }
dl { margin-block: 48px; border-bottom: 1px solid #bbb; }
dl > div { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); padding-block: 40px; border-top: 1px solid #bbb; }
dt, dd { overflow-wrap: anywhere; }
dt { font-weight: 600; padding-right: 18px; }
@media (min-width: 900px) {
  .specs { padding-top: 96px; }
  h2 { font-size: 48px; line-height: 1; }
  .layout { display: grid; grid-template-columns: minmax(0, 32%) minmax(0, 1fr); gap: 6%; }
  figure { display: block; margin: 0; position: sticky; top: calc(var(--nav-height) + 120px); align-self: start; }
  img { border-radius: 12px; width: 100%; }
  figcaption { margin-top: 24px; }
  dl { font-size: 16px; line-height: 24px; }
}
</style>
