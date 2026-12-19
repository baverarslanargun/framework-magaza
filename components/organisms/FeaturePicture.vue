<script setup lang="ts">
import type { FeatureMedia } from '~/types/model'

defineProps<{ media: FeatureMedia; once?: boolean }>()
</script>

<template>
  <ProductVideo
    v-if="media.video"
    class="clip"
    :style="{
      '--ratio': media.width + '/' + media.height,
      '--small': media.mobileVideo ? (media.mobileWidth || 1) + '/' + (media.mobileHeight || 1) : undefined
    }"
    :once="once"
    :src="media.video"
    :mobile-src="media.mobileVideo"
    :poster="media.image"
    :mobile-poster="media.mobile"
    :label="media.alt"
  />
  <picture v-else>
    <source
      v-if="media.mobile" media="(max-width: 1023px)" :srcset="media.mobile"
      :width="media.mobileWidth" :height="media.mobileHeight"
    >
    <img :src="media.image" :alt="media.alt" :width="media.width" :height="media.height" loading="lazy">
  </picture>
</template>

<style scoped>
picture { display: block; }
img { width: 100%; height: auto; }
.clip { aspect-ratio: var(--ratio); }
@media (max-width: 1023px) { .clip { aspect-ratio: var(--small, var(--ratio)); } }
</style>
