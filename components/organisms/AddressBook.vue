<script setup lang="ts">
import type { Address } from '~/types/account'

const props = defineProps<{ items: Address[]; selected?: string }>()
const emit = defineEmits<{ change: [items: Address[]]; select: [id: string] }>()
const { $firebase } = useNuxtApp()
const toast = useToast()
const editing = ref(false)
const initial = ref<Address>()
const removing = ref<Address>()
const problem = ref('')
const busy = ref(false)

function edit(item?: Address) {
  problem.value = ''
  initial.value = item
  editing.value = true
}

async function commit(items: Address[], selected?: string) {
  if (busy.value) return
  busy.value = true
  problem.value = ''
  try {
    const client = await $firebase()
    await client.save('addresses', items)
    emit('change', items)
    if (selected) emit('select', selected)
    toast(removing.value ? 'Address removed.' : 'Address saved.')
    removing.value = undefined
    editing.value = false
  } catch {
    problem.value = 'Your address book couldn’t be updated. Check your connection and try again.'
  } finally {
    busy.value = false
  }
}

function save(address: Address) {
  const list = initial.value
    ? props.items.map(item => item.id === address.id ? address : item)
    : [...props.items, address]
  return commit(list, address.id)
}

function remove() {
  return commit(props.items.filter(item => item.id !== removing.value?.id))
}
</script>

<template>
  <div class="stack">
    <p v-if="!items.length">No saved addresses. Add an address to use it at checkout.</p>
    <div class="addresses">
      <AddressCard
        v-for="address in items" :key="address.id" :address="address" :selected="selected"
        @edit="edit(address)" @remove="problem = ''; removing = address" @select="$emit('select', $event)"
      />
    </div>
    <AppButton variant="outline" class="add" @click="edit()"><AppIcon name="add" />Add address</AppButton>
    <AddressEditor v-if="editing" :initial="initial" :busy="busy" :message="problem" @close="editing = false" @save="save" />
    <PanelShell v-if="removing" title="Remove address?" @close="removing = undefined">
      <div class="stack">
        <p>Remove {{ removing.title }} from your address book? Past orders will keep their delivery address.</p>
        <FieldError :message="problem" />
        <div class="row">
          <AppButton :busy="busy" @click="remove">Remove address</AppButton>
          <AppButton variant="outline" @click="removing = undefined">Cancel</AppButton>
        </div>
      </div>
    </PanelShell>
  </div>
</template>

<style scoped>
.addresses { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 16px; }
.add { align-self: flex-start; }
</style>
