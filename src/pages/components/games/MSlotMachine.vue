<script setup lang="ts">
import { ref } from 'vue'
import { MSlotMachine, MButton } from '@m3ui-vue/m3ui-vue'
import type { SlotSymbol } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const fruit: SlotSymbol[] = [
  { id: 'cherry', text: '🍒', label: 'Cherry', weight: 5 },
  { id: 'lemon', text: '🍋', label: 'Lemon', weight: 5 },
  { id: 'grapes', text: '🍇', label: 'Grapes', weight: 4 },
  { id: 'bell', text: '🔔', label: 'Bell', weight: 3 },
  { id: 'diamond', text: '💎', label: 'Diamond', weight: 2 },
  { id: 'seven', text: '7️⃣', label: 'Seven', weight: 1 },
]
const lit = ref<number[]>([])
const message = ref('')
function judge(ids: string[]) {
  // Two or three of a kind from the left
  const n = ids[0] === ids[1] ? (ids[1] === ids[2] ? 3 : 2) : 0
  lit.value = Array.from({ length: n }, (_, i) => i)
  message.value = n === 3 ? 'Jackpot!' : n === 2 ? 'Two of a kind' : ''
}

const icons: SlotSymbol[] = [
  { id: 'star', icon: 'star', color: 'tertiary' },
  { id: 'heart', icon: 'favorite', color: 'error' },
  { id: 'bolt', icon: 'bolt', color: 'primary' },
  { id: 'leaf', icon: 'eco', color: 'success' },
]
const iconSlots = ref<InstanceType<typeof MSlotMachine>>()

const basicCode = `<script setup lang="ts">
const fruit: SlotSymbol[] = [
  { id: 'cherry', text: '🍒', label: 'Cherry', weight: 5 },
  { id: 'lemon', text: '🍋', label: 'Lemon', weight: 5 },
  // …
  { id: 'seven', text: '7️⃣', label: 'Seven', weight: 1 },
]
const lit = ref<number[]>([])

// Whether it's a win is up to you: light the matching reels
function judge(ids: string[]) {
  const n = ids[0] === ids[1] ? (ids[1] === ids[2] ? 3 : 2) : 0
  lit.value = Array.from({ length: n }, (_, i) => i)
}
<\/script>

<template>
  <MSlotMachine :symbols="fruit" :highlight="lit" @spin-start="lit = []" @end="judge" />
</template>`

const iconCode = `<MSlotMachine
  ref="slots"
  :symbols="[
    { id: 'star', icon: 'star', color: 'tertiary' },
    { id: 'heart', icon: 'favorite', color: 'error' },
    { id: 'bolt', icon: 'bolt', color: 'primary' },
    { id: 'leaf', icon: 'eco', color: 'success' },
  ]"
  :reels="4"
  :rows="1"
  :symbol-size="56"
  :spin-button="false"
  :stagger="200"
/>
<MButton @click="slots.spin(['bolt', 'bolt', 'bolt', 'bolt'])">Four bolts</MButton>`

const props: PropDef[] = [
  { name: 'symbols', type: 'SlotSymbol[]', description: 'What the reels carry' },
  { name: 'reels', type: 'number', default: '3', description: 'How many reels' },
  { name: 'rows', type: 'number', default: '3', description: 'Rows visible per reel; the middle one is the payline' },
  { name: 'symbolSize', type: 'number', default: '72', description: "A symbol cell's height (and the reel's width) in px" },
  { name: 'duration', type: 'number', default: '1800', description: 'Milliseconds until the first reel stops' },
  { name: 'stagger', type: 'number', default: '450', description: 'Milliseconds between one reel stopping and the next' },
  { name: 'highlight', type: 'boolean | number[]', default: 'false', description: 'Reels to light as winners (true = all)' },
  { name: 'payline', type: 'boolean', default: 'true', description: 'A line across the middle row' },
  { name: 'spinButton', type: 'boolean', default: 'true', description: 'The spin button under the reels' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'No spinning' },
  { name: 'label', type: 'string', description: "Accessible name (defaults to the locale's)" },
]
const events: EventDef[] = [
  { name: 'spin-start', payload: 'ids: string[]', description: 'The symbols the reels will stop on' },
  { name: 'reel-stop', payload: 'reel: number, id: string', description: 'A reel landed (play a thunk here)' },
  { name: 'end', payload: 'ids: string[]', description: 'The middle row once every reel stopped' },
]
const types: TypeDef[] = [
  {
    name: 'SlotSymbol',
    fields: [
      { name: 'id', type: 'string', description: 'What spin() takes and end gives back' },
      { name: 'label', type: 'string', description: 'Accessible name (defaults to the id)' },
      { name: 'text', type: 'string', description: 'An emoji or short text' },
      { name: 'icon', type: 'string', description: 'A Material Symbols icon' },
      { name: 'image', type: 'string', description: 'An image URL' },
      { name: 'color', type: 'string', description: 'Icon or text color: an M3 role or any CSS color' },
      { name: 'weight', type: 'number', description: 'How often the machine picks it (default 1)' },
    ],
  },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MSlotMachine</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Reels that spin and stop one after another, each overshooting a little as it lands. <code>spin(ids)</code> stops
      them on the symbols you pass (on the middle row); <code>spin()</code> picks each by <code>weight</code>. The
      machine doesn't judge wins: decide from the <code>end</code> event and pass the winning reels to
      <code>highlight</code>. Symbols are emoji, icons, images or anything through <code>#symbol</code>.
    </p>

    <ComponentDemo title="Fruit Machine" description="Rarer symbols have lower weights. Two or three of a kind light up." :code="basicCode">
      <div class="flex w-full flex-col items-center gap-3">
        <MSlotMachine :symbols="fruit" :highlight="lit" @spin-start="lit = []; message = ''" @end="judge" />
        <span class="h-6 text-title-medium font-medium text-tertiary">{{ message }}</span>
      </div>
    </ComponentDemo>

    <ComponentDemo title="Icons, One Row, Your Button" description="Four reels of one row, Material Symbols in role colors, spun to a fixed result." :code="iconCode">
      <div class="flex w-full flex-col items-center gap-4">
        <MSlotMachine ref="iconSlots" :symbols="icons" :reels="4" :rows="1" :symbol-size="56" :spin-button="false" :stagger="200" :highlight="true" />
        <div class="flex gap-2">
          <MButton @click="iconSlots?.spin()">Random</MButton>
          <MButton variant="tonal" @click="iconSlots?.spin(['bolt', 'bolt', 'bolt', 'bolt'])">Four bolts</MButton>
        </div>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Odds and Fairness</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><b>Weights set how often each symbol comes up</b> when the machine picks; a symbol's share of the reel strip says nothing about it. Where the law asks for the odds or the return to player to be published, show them yourself.</li>
      <li><b>Real money:</b> draw the result on your server (with a certified random number generator where the law asks for one) and pass it to the component, which only shows it. Nothing drawn in the browser can be trusted for a bet.</li>
    </ul>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots and Methods</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><code>#symbol</code>: draws a symbol (<code>{ symbol, reel, row }</code>)</li>
      <li><code>spin(ids?)</code>: spins and resolves with the middle row's ids</li>
    </ul>
    <h3 class="mb-3 mt-6 text-title-large font-medium">Types</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MSlotMachine" />
  </div>
</template>
