<script setup lang="ts">
import { ref } from 'vue'
import { MVirtualList, MListItem, MCard, MButton, MLoadingIndicator } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import SlotsTable from '@/components/SlotsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { SlotDef } from '@/components/SlotsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const props: PropDef[] = [
  { name: 'items', type: 'T[]', description: 'All the items; only those on screen (plus overscan) are rendered' },
  { name: 'itemKey', type: 'string | ((item, index) => string | number)', default: "'id'", description: 'Each item\'s key' },
  { name: 'itemHeight', type: 'number', default: '56', description: 'Estimated row height before a row is measured (rows can differ: each is measured once rendered)' },
  { name: 'overscan', type: 'number', default: '6', description: 'Rows rendered beyond each edge of the view' },
  { name: 'endThreshold', type: 'number', default: '5', description: 'How many rows before the end end-reached fires' },
  { name: 'dense, dividers, segmented, lines', type: '', description: 'As on MList' },
  { name: 'selectable, selected', type: '', description: 'As on MList (v-model:selected)' },
  { name: 'multiSelect, checked, selectionMode', type: '', description: 'As on MList (v-model:checked, v-model:selection-mode)' },
]
const events: EventDef[] = [
  { name: 'end-reached', payload: '', description: 'The last rows came into view (once per length of items): load more' },
  { name: 'update:selected / update:checked / update:selectionMode', payload: '', description: 'As on MList' },
]
const slots: SlotDef[] = [
  { name: '#default', scope: '{ item, index }', description: 'One row: an MListItem (a single element)' },
  { name: '#footer', description: 'After the rows, e.g. a loading indicator' },
]
const types: TypeDef[] = [
  { name: 'Template ref', fields: [{ name: 'scrollToIndex(index, align?, behavior?)', type: "(index: number, align?: 'start' | 'center' | 'end' | 'auto', behavior?: ScrollBehavior) => void", required: true, description: 'Scrolls a row into view' }] },
]

const NAMES = ['Ana Torres', 'Luis Gómez', 'Marta Ruiz', 'Sofía Lima', 'Pablo Díaz', 'Eva Flores', 'Carlos Vega', 'Lucía Paz']
const SUBJECTS = ['Design review', 'Release notes', 'Dinner on Saturday?', 'Roadmap Q4', 'Invoice #', 'Flight to Lisbon']
const make = (from: number, n: number) =>
  Array.from({ length: n }, (_, k) => {
    const i = from + k
    return { id: i, name: NAMES[i % NAMES.length]!, subject: `${SUBJECTS[i % SUBJECTS.length]} ${i}`, long: i % 5 === 0 }
  })
const contacts = ref(make(0, 10_000))
const list = ref<InstanceType<typeof MVirtualList>>()
const checked = ref<(string | number)[]>([])

// Infinite feed
const feed = ref(make(0, 30))
const loading = ref(false)
function loadMore() {
  if (loading.value || feed.value.length >= 300) return
  loading.value = true
  setTimeout(() => {
    feed.value = [...feed.value, ...make(feed.value.length, 30)]
    loading.value = false
  }, 900)
}
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MVirtualList</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      An <code>MList</code> that only renders the rows on screen, so ten thousand items scroll like ten. Rows can
      have different heights (each is measured once rendered), it takes MList's selection and selection mode,
      and <code>end-reached</code> tells you when to load more. Give it a height: it scrolls itself.
    </p>

    <ComponentDemo
      title="10,000 rows"
      description="Every fifth row has three lines. Long-press a row to start selecting (multi-select), and jump with scrollToIndex."
      :code="`<MVirtualList v-model:checked=&quot;checked&quot; :items=&quot;contacts&quot; :item-height=&quot;72&quot; multi-select class=&quot;h-96&quot;>
  <template #default=&quot;{ item }&quot;>
    <MListItem :value=&quot;item.id&quot; :title=&quot;item.name&quot; :subtitle=&quot;item.subject&quot; :avatar-name=&quot;item.name&quot; />
  </template>
</MVirtualList>`"
    >
      <div class="flex w-full max-w-md flex-col gap-3">
        <div class="flex flex-wrap gap-2">
          <MButton variant="tonal" size="sm" @click="list?.scrollToIndex(5000, 'center', 'smooth')">Go to row 5,000</MButton>
          <MButton variant="tonal" size="sm" @click="list?.scrollToIndex(0)">Top</MButton>
          <span class="self-center text-body-small text-on-surface-variant">{{ checked.length }} checked</span>
        </div>
        <MCard variant="outlined" class="overflow-hidden">
          <MVirtualList ref="list" v-model:checked="checked" :items="contacts" :item-height="72" multi-select class="h-96">
            <template #default="{ item }">
              <MListItem
                :value="item.id"
                :title="item.name"
                :subtitle="item.subject"
                :description="item.long ? 'A longer message that takes a third line, so rows differ in height and are measured.' : undefined"
                :avatar-name="item.name"
              />
            </template>
          </MVirtualList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Infinite feed"
      description="end-reached loads 30 more each time (up to 300), with a loading indicator in #footer."
      :code="`<MVirtualList :items=&quot;feed&quot; class=&quot;h-80&quot; @end-reached=&quot;loadMore&quot;>
  <template #default=&quot;{ item }&quot;><MListItem :title=&quot;item.subject&quot; /></template>
  <template #footer><MLoadingIndicator v-if=&quot;loading&quot; /></template>
</MVirtualList>`"
    >
      <MCard variant="outlined" class="w-full max-w-md overflow-hidden">
        <MVirtualList :items="feed" class="h-80" @end-reached="loadMore">
          <template #default="{ item }">
            <MListItem :title="item.subject" :subtitle="item.name" icon="mail" />
          </template>
          <template #footer>
            <div v-if="loading" class="flex justify-center py-4"><MLoadingIndicator /></div>
          </template>
        </MVirtualList>
      </MCard>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots</h3>
    <SlotsTable :slots="slots" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">API</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MVirtualList" />
  </div>
</template>
