<script setup lang="ts">
import { ref } from 'vue'
import { MRadioGroup } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'

const shipping = ref('standard')
const radioVal = ref('a')
const radioOptions = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]

const radioColorVal = ref('error')

const radioGroupProps: PropDef[] = [
  { name: 'modelValue', type: 'unknown', description: 'Selected value (v-model)' },
  { name: 'options', type: '{ label: string, value: unknown, description?: string, disabled?: boolean }[]', description: 'Radio options; description adds supporting text under an option' },
  { name: 'label', type: 'string', description: 'Group label' },
  { name: 'direction', type: "'column' | 'row'", default: "'column'", description: 'Layout direction' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables all radios' },
  { name: 'color', type: "'primary' | 'secondary' | 'tertiary' | 'error'", default: "'primary'", description: 'Radio color' },
  { name: 'error', type: 'boolean | string', description: 'Error state. A string is also the message' },
  { name: 'errorLabel', type: 'string', description: 'Error message shown when error is true' },
  { name: 'required', type: 'boolean', default: 'false', description: 'Inside an MForm or with rules, an option must be picked' },
  { name: 'rules', type: 'ValidationRule | ValidationRule[]', description: "Validation rules: functions (value, ctx) => true | 'message' (may be async) or a Standard Schema. See MForm" },
  { name: 'validateOn', type: "'blur' | 'input' | 'submit'", default: "'blur'", description: 'When the rules are checked and shown' },
  { name: 'validateDebounce', type: 'number', description: "Wait this long (ms) after the value stops changing before re-checking: one request for an async rule, not one per key. Defaults to its MForm's" },
  { name: 'name', type: 'string', description: 'The key of this field in its MForm' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MRadioGroup</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A group of radio buttons sharing a single selection, column or row layout.
    </p>

    <ComponentDemo
      title="Radio Group"
      description="Grouped radio buttons with vertical or horizontal layout."
      :code="`<template>
  <MRadioGroup
    v-model=&quot;value&quot;
    :options=&quot;[
      { label: 'Small', value: 'sm' },
      { label: 'Medium', value: 'md' },
      { label: 'Large', value: 'lg' },
    ]&quot;
    label=&quot;Size&quot;
  />
</template>`"
    >
      <MRadioGroup v-model="radioVal" :options="radioOptions" label="Size (column)" />
      <MRadioGroup v-model="radioVal" :options="radioOptions" label="Size (row)" direction="row" />
    </ComponentDemo>

    <ComponentDemo
      title="Colors"
      description="color accepts any of the 4 M3 roles, same set as MCheckbox/MSwitch."
      :code="`<MRadioGroup v-model=&quot;value&quot; :options=&quot;options&quot; color=&quot;error&quot; label=&quot;Priority&quot; />`"
    >
      <MRadioGroup
        v-model="radioColorVal"
        :options="[{ label: 'Low', value: 'low' }, { label: 'Medium', value: 'medium' }, { label: 'High', value: 'error' }]"
        color="error"
        label="Priority"
        direction="row"
      />
    </ComponentDemo>

    <ComponentDemo
      title="Options with descriptions"
      description="Give an option a description to explain it under its label."
      :code="`<MRadioGroup
  v-model=&quot;shipping&quot;
  label=&quot;Shipping&quot;
  :options=&quot;[
    { label: 'Standard', value: 'standard', description: '3–5 business days · Free' },
    { label: 'Express', value: 'express', description: 'Next business day · $9.99' },
    { label: 'Pickup', value: 'pickup', description: 'Ready in 2 hours at the store' },
  ]&quot;
/>`"
    >
      <MRadioGroup
        v-model="shipping"
        label="Shipping"
        :options="[
          { label: 'Standard', value: 'standard', description: '3–5 business days · Free' },
          { label: 'Express', value: 'express', description: 'Next business day · $9.99' },
          { label: 'Pickup', value: 'pickup', description: 'Ready in 2 hours at the store' },
        ]"
      />
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="radioGroupProps" />

    <ComponentPager current="MRadioGroup" />
  </div>
</template>
