<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'account' })
usePageMeta('My reviews', 'View or edit your product ratings.')
const { data, busy, status, error, refresh, update, problem } = useReviews()
const removing = ref('')

async function remove() {
  if (await update(removing.value)) removing.value = ''
}
</script>

<template>
  <section class="stack">
    <h1>My reviews</h1>
    <DataStatus
      :pending="status === 'pending'" :error="!!error" :empty="!data.length"
      empty-text="You haven’t reviewed a product yet." @retry="refresh()"
    >
      <template #empty><NuxtLink class="btn" to="/marketplace">Find a product</NuxtLink></template>
      <ReviewCard v-for="review in data" :key="review.slug" :author="review.title" :rating="review.rating" :comment="review.comment">
        <div class="row">
          <NuxtLink class="link" :to="'/products/' + review.slug + '#reviews'">View or edit</NuxtLink>
          <button class="link" @click="removing = review.slug; problem = ''">Remove</button>
        </div>
      </ReviewCard>
    </DataStatus>
    <PanelShell v-if="removing" title="Remove this review?" @close="removing = ''">
      <FieldError :message="problem" />
      <div class="row">
        <AppButton :busy="busy" @click="remove">Remove review</AppButton>
        <AppButton variant="outline" @click="removing = ''">Cancel</AppButton>
      </div>
    </PanelShell>
  </section>
</template>
