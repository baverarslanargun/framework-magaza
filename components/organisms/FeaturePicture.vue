<script setup lang="ts">
import type { FeatureMedia } from '~/types/model'

defineProps<{ media: FeatureMedia }>()
</script>

<template>
  <ProductVideo
    v-if="media.video"
    class="clip"
    :class="{ square: media.mobileVideo }"
    :style="{ '--ratio': media.width + '/' + media.height }"
    :src="media.video"
    :mobile-src="media.mobileVideo"
    :poster="media.image"
    :mobile-poster="media.mobile"
    :label="media.alt"
  />
  <picture v-else>
    <source v-if="media.mobile" media="(max-width: 767px)" :srcset="media.mobile">
    <img :src="media.image" :alt="media.alt" :width="media.width" :height="media.height" loading="lazy">
  </picture>
</template>

<style scoped>
img { width: 100%; }
.clip { aspect-ratio: var(--ratio); }
@media (max-width: 1023px) { .square { aspect-ratio: 1; } }
</style>
