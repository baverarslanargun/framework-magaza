<script setup lang="ts">
import type { FactoryKitInfo } from '~/types/api'
import type { Product } from '~/types/catalog'

const props = defineProps<{ product: Product; description: string; kit: FactoryKitInfo }>()
const { region } = useRegion()
const selected = ref(props.kit.groups.map(group => group.initial))
const reminder = computed(() => props.kit.groups.map((group, i) => {
  const option = group.options[selected.value[i]]
  return [group.title, option.label, option.cpu].filter(Boolean).join(' - ')
}).join(', '))
</script>

<template>
  <div class="kit">
    <ProductGallery full :images="product.images" :captions="kit.photos" :title="product.title" />
    <div class="options">
      <h1>{{ product.title }}</h1>
      <div class="repair">
        <img src="/catalog/systems/repair-score.png" width="216" height="128" lang="fr" alt="Indice de réparabilité 9,7">
        <p lang="fr">
          <a href="https://frame.work/french_reparability_index.pdf" target="_blank" rel="noopener">
            Télécharger le calcul de l’indice de réparabilité
          </a>
        </p>
      </div>
      <p class="description">{{ description }}</p>
      <p class="items">Included items:</p>
      <KitChoiceGroup
        v-for="(group, index) in kit.groups"
        :key="group.title"
        v-model="selected[index]"
        class="group"
        :group="group"
        :region="region"
      />
      <KitReminder :slug="product.slug" :option="reminder" />
      <div class="notes">
        <p><AppIcon name="info" />Some options delay shipping</p>
        <p><AppIcon name="privacy_tip" /><NuxtLink to="/your-europe-guarantee-rights">Your EU guarantee rights</NuxtLink></p>
      </div>
    </div>
  </div>
  <ProductSupport />
</template>

<style scoped>
.kit { color: #1f1f1f; margin-inline: auto; padding: 52px 24px 104px; max-width: 768px; }
h1 { font-size: 1.5rem; line-height: 32px; }
.repair {
  display: flex; align-items: center; gap: 16px; width: min(320px, 100%); margin: 12px 0 32px;
  padding: 16px; border: 1px solid #e1dfde; background: white; border-radius: 8px; font-size: .75rem; line-height: 16px;
}
.repair img { width: 90px; flex: none; }
.description { line-height: 28px; max-width: 65ch; }
.items { margin-top: 24px; font-size: 1.25rem; line-height: 28px; font-weight: 600; }
.group { margin-top: 24px; }
.notes { display: grid; gap: 8px; font-size: .875rem; line-height: 20px; }
.notes p { display: flex; align-items: center; gap: 24px; min-height: 32px; }
@media (width >= 1024px) {
  .kit { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 4px; padding-block: 76px 152px; max-width: 1024px; }
  .description { line-height: 1.77778; }
  .options { grid-column: 8 / 13; padding-left: 32px; }
  h1 { font-size: 2.25rem; line-height: 40px; }
}
@media (width >= 1280px) {
  .kit { padding-inline: 40px; max-width: 1440px; gap: 20px; }
  .options { grid-column: 8 / 12; }
}
</style>
