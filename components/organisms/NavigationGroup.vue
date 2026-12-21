<script setup lang="ts">
import { modelMenu } from '~/data/navigation'
import type { MenuGroup } from '~/types/navigation'

const props = defineProps<{ group: MenuGroup }>()
const image = ref(props.group.links?.[0]?.image)
</script>

<template>
  <div v-if="group.models" class="models">
    <ModelLinks v-for="model in group.models" :key="model.slug" :model="modelMenu(model)" @open="$router.push($event)" />
  </div>
  <div v-else class="links-grid">
    <div class="links">
      <NuxtLink
        v-for="link in group.links"
        :key="link.to"
        :to="link.to"
        @mouseenter="image = link.image"
        @focus="image = link.image"
      >
        {{ link.title }}
      </NuxtLink>
    </div>
    <img v-if="image" :src="image" width="320" height="320" alt="">
  </div>
</template>

<style scoped>
.models { display: flex; gap: 48px; }
.links-grid { display: flex; gap: 48px; justify-content: space-between; padding-inline: 8%; }
.links { display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, auto); align-content: center; column-gap: 64px; }
.links a { display: block; padding-block: 8px; text-decoration: none; }
.links a:hover { text-decoration: underline; }
.links-grid img { object-fit: cover; border-radius: 16px; }
@media (width < 1280px) {
  .models, .links, .links-grid { display: grid; grid-auto-flow: row; gap: 8px; padding: 0; }
  .models { gap: 32px; }
  .links-grid img { display: none; }
}
</style>
