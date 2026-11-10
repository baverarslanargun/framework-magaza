<script setup lang="ts">
import type { Product } from '~/types/catalog'
import type { Review } from '~/types/account'
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'

const props = defineProps<{ product: Product }>()
const auth = useAuthStore()
const ui = useUiStore()
const { data, busy, status, error, refresh, update, problem } = useReviews()
const review = computed(() => data.value.find(item => item.slug === props.product.slug))
const editing = ref(false)
const examples: Record<string, string> = {
  'expansion-cards': 'I moved the port to the left side so the cable stays out of the way of my mouse.',
  keyboards: 'It took me a few days to get used to this layout. The spacing works well for typing.',
  laptops: 'I used my own drive and added more memory a few months later.',
  desktops: 'The case fits on the shelf next to my monitor. I can reach the front ports easily.',
  'memory-storage': 'I checked the module size in the specs before ordering. It fits my system.',
}
const sample = computed(() => examples[props.product.categories[0]])

function openEditor() {
  if (!auth.signedIn) return ui.open('login')
  problem.value = ''
  editing.value = true
}

async function save(item: Review) {
  if (await update(props.product.slug, item)) editing.value = false
}
</script>

<template>
  <section class="stack">
    <h2>Reviews</h2>
    <ReviewCard v-if="sample" author="Example review" :rating="4" :comment="sample" />
    <p v-else-if="!review && !auth.signedIn">No reviews yet.</p>
    <AppButton v-if="!auth.signedIn" variant="outline" @click="openEditor">Sign in to review</AppButton>
    <DataStatus v-else :pending="status === 'pending'" :error="!!error" @retry="refresh()">
      <ReviewCard v-if="review" author="Your review" :rating="review.rating" :comment="review.comment" />
      <p v-else-if="!sample">No reviews yet.</p>
      <AppButton variant="outline" @click="openEditor">
        {{ review ? 'Edit review' : 'Write a review' }}
      </AppButton>
    </DataStatus>
    <ReviewEditor v-if="editing" :product="product" :initial="review" :message="problem" :busy="busy" @save="save" @close="editing = false" />
  </section>
</template>

<style scoped>
button { align-self: flex-start; }
</style>
