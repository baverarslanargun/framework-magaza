<script setup lang="ts">
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{
  modelValue: string
  label: string
  type?: string
  error?: string
}>(), { type: 'text' })
defineEmits<{ 'update:modelValue': [value: string] }>()
const id = useId()
</script>

<template>
  <div class="field">
    <FieldLabel :target="id" :label="label" />
    <TextInput
      :id="id"
      :type="type"
      :model-value="modelValue"
      :invalid="!!error"
      :aria-describedby="error ? id + '-error' : undefined"
      v-bind="$attrs"
      @update:model-value="$emit('update:modelValue', $event)"
    />
    <FieldError :id="id + '-error'" :message="error" />
  </div>
</template>

<style scoped>
.field { display: grid; gap: 6px; min-width: 0; }
</style>
