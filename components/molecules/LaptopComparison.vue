<script setup lang="ts">
import type { SystemComparison } from '~/types/configurator'
import type { Region } from '~/types/region'

const props = defineProps<{ comparison: SystemComparison; region: Region }>()
const columns = ref(props.comparison.options.slice(0, 3).map((_, index) => index))
const models = computed(() => columns.value.map(index => props.comparison.models?.[index]))
</script>

<template>
  <div class="comparison" :style="{ '--count': columns.length }">
    <div class="grid options">
      <span aria-hidden="true" />
      <div v-for="(model, index) in models" :key="index" class="column">
        <div class="selection">
          <select v-model="columns[index]" :aria-label="'System ' + (index + 1)">
            <option v-for="(name, value) in comparison.options" :key="name" :value="value">{{ name }}</option>
          </select>
          <AppIcon name="expand_more" :size="18" />
        </div>
        <div v-if="model" class="model">
          <p><b>{{ model.title }}</b></p>
          <p>Starting at <b><PriceText :amount="model.price" :region="region" cents /></b></p>
          <div class="shipping">
            <AppIcon name="local_shipping" />
            <span v-if="model.preorder" class="order">Pre-order</span>
            <span>{{ model.ships }}</span>
          </div>
        </div>
      </div>
    </div>
    <dl>
      <div v-for="row in comparison.rows" :key="row.label" class="grid feature">
        <dt>{{ row.label }}</dt>
        <dd v-for="(option, index) in columns" :key="index" class="column">
          <span class="sr-only">{{ comparison.options[option] }} </span>
          {{ row.values[option] || 'N/A' }}
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.grid { display: grid; gap: 40px; }
.options { padding-bottom: 40px; }
.column { min-width: 0; }
.selection { position: relative; }
select {
  display: block; width: 100%; padding: 8px 36px 8px 12px; line-height: 20px; border: 1px solid #e8e7e6;
  border-radius: 8px; background: #f2f2f2; font-size: .875rem; appearance: none; text-overflow: ellipsis;
}
.selection .icon { position: absolute; right: 12px; top: 10px; pointer-events: none; }
.model {
  margin-top: 16px; padding: 24px 24px 20px; font-size: .875rem; line-height: 20px;
  min-height: 189px; background: #e7f0ff; border: 1px solid #c8d9f2; border-radius: 8px;
}
.model p + p { margin-block: 16px 8px; }
.shipping { display: flex; align-items: center; gap: 8px; }
.order { flex: none; background: #476b6b; color: white; font-size: .75rem; font-weight: 500; border-radius: 4px; padding: 2px 8px; }
dl, dd { margin: 0; }
.feature { border-top: 1px solid #c2bebc; padding-block: 40px; overflow-wrap: anywhere; }
dt { font-weight: 600; }
dd { white-space: pre-line; }
@media (min-width: 1024px) {
  .grid { grid-template-columns: minmax(0, 1fr) repeat(var(--count), minmax(0, 1.73fr)); }
}
@media (min-width: 1024px) and (max-width: 1279px), (max-width: 380px) {
  .shipping { flex-wrap: wrap; }
}
@media (max-width: 1023px) {
  .options > span, .column:nth-child(n+3) { display: none; }
}
</style>
