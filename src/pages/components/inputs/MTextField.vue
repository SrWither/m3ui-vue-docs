<script setup lang="ts">
import { ref } from 'vue'
import { MTextField } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import SlotsTable from '@/components/SlotsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import LongContentFields from '@/components/demos/LongContentFields.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { SlotDef } from '@/components/SlotsTable.vue'

const textFilled = ref('')
const textOutlined = ref('')
const textPassword = ref('')
const textMultiline = ref('')
const textGrow = ref('')
const textGrowOutlined = ref('')
const textError = ref('bad value')
const textClearable = ref('Hello world')
const textDebounce = ref('')
const debounceLog = ref('')
function onDebounced(v: string) {
  debounceLog.value = `@debounced at ${new Date().toLocaleTimeString()}: "${v}"`
}
const textRequired = ref('')
const textTrailing = ref('Hello')
const textCode = ref('')

const textFieldExposed: PropDef[] = [
  { name: 'focus(options?) / blur()', type: 'function', description: 'Focus the field, or take focus away' },
  { name: 'validate() / resetValidation()', type: 'function', description: 'Check its rules and show the result (resolves to whether they pass) / hide its error' },
  { name: 'select() / setSelectionRange(start, end)', type: 'function', description: 'Select all its text, or part of it (a file name without its extension)' },
  { name: 'inputEl', type: 'HTMLInputElement | HTMLTextAreaElement', description: 'The element itself. MNumberField, MMaskField and MTagInput expose the same (MNumberField without setSelectionRange)' },
]
const textFieldProps: PropDef[] = [
  { name: 'modelValue', type: 'string | number', description: 'Bound value (v-model)' },
  { name: 'label', type: 'string', description: 'Field label' },
  { name: 'placeholder', type: 'string', description: 'Shown while the field is focused and empty (the label sits above it then, as in M3)' },
  { name: 'type', type: 'string', default: "'text'", description: 'HTML input type' },
  { name: 'variant', type: "'filled' | 'outlined'", default: "'filled'", description: 'Visual style' },
  { name: 'error', type: 'boolean | string', description: 'Puts the field in error state (red border and label). A string is also the message' },
  { name: 'errorLabel', type: 'string', description: 'Error message shown below the field (only visible when error is true)' },
  { name: 'hint', type: 'string', description: 'Hint text shown below the field' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the field' },
  { name: 'required', type: 'boolean', default: 'false', description: 'Marks as required — adds a red asterisk after the label; inside an MForm or with rules, also validates it' },
  { name: 'rules', type: 'ValidationRule | ValidationRule[]', description: "Validation rules: functions (value, ctx) => true | 'message' (may be async) or a Standard Schema (zod, valibot). See MForm" },
  { name: 'validateOn', type: "'blur' | 'input' | 'submit'", default: "'blur'", description: 'When the rules are checked and shown: on leaving the field (live after that), while typing, or only on submit' },
  { name: 'validateDebounce', type: 'number', description: "Wait this long (ms) after the value stops changing before re-checking: one request for an async rule, not one per key. Defaults to its MForm's" },
  { name: 'name', type: 'string', description: 'Native name; also the key of this field in its MForm' },
  { name: 'multiline', type: 'boolean', default: 'false', description: 'Renders a textarea instead of an input' },
  { name: 'rows', type: 'number', default: '3', description: 'Textarea rows (when multiline); with autoGrow, the fewest it shrinks to' },
  { name: 'autoGrow', type: 'boolean', default: 'false', description: 'Multiline only: grows with the text from rows up to maxRows, instead of a fixed height with a drag handle' },
  { name: 'maxRows', type: 'number', description: 'With autoGrow, the most rows it grows to before scrolling. Unset grows without limit' },
  { name: 'autocomplete', type: 'string', description: 'Passed through to the native autocomplete attribute' },
  { name: 'leadingIcon', type: 'string', description: 'Material Symbol shown before the input' },
  { name: 'clearable', type: 'boolean', default: 'false', description: 'Show a clear button when the field has a value' },
  { name: 'fieldBg', type: 'string', description: 'Overrides the auto-detected background color used to cut the floating label out of the outlined border' },
  { name: 'debounce', type: 'number', default: '0', description: 'Delay (ms) before firing the @debounced event. v-model always updates immediately' },
]

const textFieldEvents: EventDef[] = [
  { name: 'update:modelValue', payload: 'string', description: 'Emitted on every keystroke — powers v-model' },
  { name: 'debounced', payload: 'string', description: 'Emitted debounce ms after the user stops typing (only when debounce > 0)' },
  { name: 'blur / focus', payload: 'FocusEvent', description: "The field lost / gained focus (wire vee-validate's handleBlur or Vuelidate's $touch to blur)" },
]

const textFieldSlots: SlotDef[] = [
  { name: 'trailing', description: 'Custom trailing content (e.g. an icon button) — replaces the built-in clear button when present' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MTextField</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      The standard single- or multi-line text input, filled or outlined, with floating label.
    </p>

    <ComponentDemo
      title="Variants"
      description="Filled and outlined styles."
      :code="`<template>
  <MTextField v-model=&quot;value&quot; label=&quot;Filled&quot; />
  <MTextField v-model=&quot;value&quot; label=&quot;Outlined&quot; variant=&quot;outlined&quot; />
</template>`"
    >
      <div class="grid w-full gap-4 sm:grid-cols-2">
        <MTextField v-model="textFilled" label="Filled" />
        <MTextField v-model="textOutlined" label="Outlined" variant="outlined" />
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Icons & Types"
      description="Leading icons and different input types."
      :code="`<template>
  <MTextField v-model=&quot;val&quot; label=&quot;Email&quot; type=&quot;email&quot; leading-icon=&quot;mail&quot; />
  <MTextField v-model=&quot;val&quot; label=&quot;Password&quot; type=&quot;password&quot; leading-icon=&quot;lock&quot; />
</template>`"
    >
      <div class="grid w-full gap-4 sm:grid-cols-2">
        <MTextField v-model="textFilled" label="Email" type="email" leading-icon="mail" hint="We'll never share your email" />
        <MTextField v-model="textPassword" label="Password" type="password" leading-icon="lock" />
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="States"
      description="Error, disabled, required, and multiline."
      :code="`<template>
  <MTextField v-model=&quot;val&quot; label=&quot;Username&quot; :error=&quot;true&quot; error-label=&quot;Already taken&quot; />
  <MTextField v-model=&quot;val&quot; label=&quot;Disabled&quot; :disabled=&quot;true&quot; />
  <MTextField v-model=&quot;val&quot; label=&quot;Full name&quot; :required=&quot;true&quot; />
  <MTextField v-model=&quot;val&quot; label=&quot;Bio&quot; :multiline=&quot;true&quot; :rows=&quot;3&quot; />
</template>`"
    >
      <div class="grid w-full gap-4 sm:grid-cols-2">
        <MTextField v-model="textError" label="Username" :error="true" error-label="Already taken" />
        <MTextField model-value="Can't edit this" label="Disabled" :disabled="true" />
        <MTextField v-model="textRequired" label="Full name" :required="true" />
      </div>
      <div class="mt-4 grid w-full gap-4 sm:grid-cols-2">
        <MTextField v-model="textMultiline" label="Bio" :multiline="true" :rows="3" leading-icon="edit_note" />
        <MTextField v-model="textMultiline" label="Bio" :multiline="true" :rows="3" leading-icon="edit_note" variant="outlined" />
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Auto-growing"
      description="With autoGrow a multiline field starts at rows and grows with the text up to maxRows, then scrolls, with no drag handle. For your own bare textarea (a chat composer), the useAutoGrow composable does the same."
      :code="`<MTextField v-model=&quot;text&quot; label=&quot;Message&quot; multiline auto-grow :rows=&quot;1&quot; :max-rows=&quot;6&quot; />
<MTextField v-model=&quot;text&quot; label=&quot;Description&quot; multiline auto-grow :rows=&quot;2&quot; variant=&quot;outlined&quot; />`"
    >
      <div class="flex w-full max-w-md flex-col gap-4">
        <MTextField v-model="textGrow" label="Message" multiline auto-grow :rows="1" :max-rows="6" hint="1 to 6 rows, then it scrolls" />
        <MTextField v-model="textGrowOutlined" label="Description" multiline auto-grow :rows="2" variant="outlined" hint="From 2 rows, no limit" />
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Clearable"
      description="Add a clear button that appears when the field has a value."
      :code="`<MTextField v-model=&quot;text&quot; label=&quot;Search&quot; leading-icon=&quot;search&quot; :clearable=&quot;true&quot; />`"
      :script="`import { MTextField } from '@m3ui-vue/m3ui-vue'

const text = ref('Hello world')`"
    >
      <div class="grid w-full gap-4 sm:grid-cols-2">
        <MTextField v-model="textClearable" label="Search" leading-icon="search" :clearable="true" />
        <MTextField v-model="textClearable" label="Outlined" leading-icon="search" :clearable="true" variant="outlined" />
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Trailing Slot"
      description="The trailing slot replaces the built-in clear button with any custom content — e.g. a character counter or an action icon."
      :code="`<MTextField v-model=&quot;text&quot; label=&quot;Tweet&quot; :multiline=&quot;true&quot;>
  <template #trailing>
    <span class=&quot;text-label-small text-on-surface-variant&quot;>{{ text.length }}/280</span>
  </template>
</MTextField>`"
    >
      <div class="w-full sm:w-80">
        <MTextField v-model="textTrailing" label="Tweet" variant="outlined">
          <template #trailing>
            <span class="pe-1 text-label-small text-on-surface-variant">{{ textTrailing.length }}/280</span>
          </template>
        </MTextField>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Debounce"
      description="v-model updates immediately, but the @debounced event only fires after the user stops typing. Useful for search inputs that trigger API calls."
      :code='`<MTextField
  v-model=&quot;search&quot;
  label=&quot;Search API&quot;
  leading-icon=&quot;search&quot;
  :debounce=&quot;500&quot;
  @debounced=&quot;fetchResults&quot;
/>`'
      :script='`import { MTextField } from &apos;@m3ui-vue/m3ui-vue&apos;

const search = ref(&apos;&apos;)

function fetchResults(value: string) {
  // Only fires after 500ms of inactivity
  api.search(value)
}`'
    >
      <div class="grid w-full gap-4 sm:grid-cols-2">
        <MTextField
          v-model="textDebounce"
          label="Search (500ms debounce)"
          leading-icon="search"
          :debounce="500"
          @debounced="onDebounced"
        />
        <div class="flex items-center">
          <p class="text-body-medium text-on-surface-variant">
            {{ debounceLog || 'Type something — @debounced fires after 500ms of inactivity' }}
          </p>
        </div>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Native attributes"
      description="Attributes that aren't props (inputmode, enterkeyhint, maxlength, pattern, readonly, aria-*, an id, native listeners like @keydown) go on the input itself; class, style and data-* stay on the field's box. Same in every text-like field, the selects (on their trigger) and the checkbox, radio and switch. On a phone this one opens the numeric keypad with a Next key."
      :code='`<MTextField
  v-model=&quot;code&quot;
  label=&quot;Verification code&quot;
  placeholder=&quot;6 digits&quot;
  inputmode=&quot;numeric&quot;
  enterkeyhint=&quot;next&quot;
  maxlength=&quot;6&quot;
  autocomplete=&quot;one-time-code&quot;
  class=&quot;max-w-xs&quot;
/>`'
    >
      <MTextField
        v-model="textCode"
        label="Verification code"
        placeholder="6 digits"
        inputmode="numeric"
        enterkeyhint="next"
        maxlength="6"
        autocomplete="one-time-code"
        class="w-full max-w-xs"
      />
    </ComponentDemo>

    <ComponentDemo
      title="Long content in a narrow field"
      description="Every field at once, 200px or 360px wide, with a long value, label and placeholder. Values in a fixed-height field stay on one line and end in an ellipsis (hover shows the whole value); native inputs scroll; chips and multiline grow downward. Nothing runs over the label, the border or the icons, in either variant, disabled or in error."
      :code='`<div style=&quot;width: 200px&quot;>
  <MSelect v-model=&quot;status&quot; label=&quot;Estado de cumplimiento&quot; :options=&quot;options&quot; clearable />
  <MTextField v-model=&quot;text&quot; label=&quot;Descripción&quot; leading-icon=&quot;description&quot; clearable />
  <MMultiSelect v-model=&quot;statuses&quot; label=&quot;Estados&quot; :options=&quot;options&quot; clearable />
  <MDateRangePicker v-model=&quot;range&quot; label=&quot;Período&quot; />
  <!-- …and every other field -->
</div>`'
    >
      <LongContentFields />
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="textFieldProps" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="textFieldEvents" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots</h3>
    <SlotsTable :slots="textFieldSlots" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Exposed</h3>
    <PropsTable :props="textFieldExposed" />

    <ComponentPager current="MTextField" />
  </div>
</template>
