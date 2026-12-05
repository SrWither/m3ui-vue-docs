<script setup lang="ts">
import { ref } from 'vue'
import { MSpinWheel, MButton, MChip } from '@m3ui-vue/m3ui-vue'
import type { SpinWheelSegment } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const prizes: SpinWheelSegment[] = [
  { label: '10% off', icon: 'sell' },
  { label: 'Free coffee', icon: 'local_cafe' },
  { label: 'Try again', icon: 'replay' },
  { label: 'Tote bag', icon: 'shopping_bag' },
  { label: '20% off', icon: 'sell' },
  { label: 'Sticker', icon: 'star' },
  { label: 'Try again', icon: 'replay' },
  { label: 'Grand prize', icon: 'emoji_events', color: 'tertiary', weight: 0.2 },
]
const won = ref<string | null>(null)

const server = ref<InstanceType<typeof MSpinWheel>>()
const serverResult = ref('')
async function spinFromServer() {
  serverResult.value = ''
  // Pretend the server answered with index 1
  const index = await new Promise<number>((r) => setTimeout(() => r(1), 300))
  await server.value?.spin(index)
  serverResult.value = prizes[index]!.label
}

const odds: SpinWheelSegment[] = [
  { label: 'Common', color: 'surface-container-highest', weight: 60 },
  { label: 'Rare', color: 'secondary', weight: 25 },
  { label: 'Epic', color: '#7b1fa2', weight: 12 },
  { label: 'Legendary', color: '#f9a825', weight: 3 },
]
const ticks = ref(0)

const basicCode = `<script setup lang="ts">
import { ref } from 'vue'
import { MSpinWheel, type SpinWheelSegment } from '@m3ui-vue/m3ui-vue'

const prizes: SpinWheelSegment[] = [
  { label: '10% off', icon: 'sell' },
  { label: 'Free coffee', icon: 'local_cafe' },
  { label: 'Try again', icon: 'replay' },
  // …
  { label: 'Grand prize', icon: 'emoji_events', color: 'tertiary', weight: 0.2 },
]
const won = ref<string | null>(null)
<\/script>

<template>
  <MSpinWheel :segments="prizes" @spin-start="won = null" @end="(i, seg) => (won = seg.label)" />
  <p v-if="won">You won: {{ won }}</p>
</template>`

const serverCode = `<script setup lang="ts">
const wheel = ref<InstanceType<typeof MSpinWheel>>()

async function play() {
  // The server draws the prize (and records it); the wheel only shows it
  const { index } = await fetch('/api/spin', { method: 'POST' }).then((r) => r.json())
  await wheel.value?.spin(index)
  // the wheel has stopped on it here
}
<\/script>

<template>
  <MSpinWheel ref="wheel" :segments="prizes" :center-button="false" />
  <MButton @click="play">Spin</MButton>
</template>`

const oddsCode = `<MSpinWheel
  :segments="[
    { label: 'Common', color: 'surface-container-highest', weight: 60 },
    { label: 'Rare', color: 'secondary', weight: 25 },
    { label: 'Epic', color: '#7b1fa2', weight: 12 },
    { label: 'Legendary', color: '#f9a825', weight: 3 },
  ]"
  size-by-weight
  pointer="right"
  :duration="3500"
  @tick="playClick"
/>`

const props: PropDef[] = [
  { name: 'segments', type: 'SpinWheelSegment[]', description: 'The slices, clockwise from the top' },
  { name: 'size', type: 'number', description: 'Diameter in px; unset, 320px or the width a class gives it' },
  { name: 'duration', type: 'number', default: '5000', description: 'Milliseconds a spin lasts' },
  { name: 'turns', type: 'number', default: '5', description: 'Whole turns before it stops (at least)' },
  { name: 'pointer', type: "'top' | 'right' | 'bottom' | 'left'", default: "'top'", description: 'Where the pointer sits' },
  { name: 'sizeByWeight', type: 'boolean', default: 'false', description: 'Slices sized by their size (or weight) instead of equal' },
  { name: 'centerButton', type: 'boolean', default: 'true', description: 'Show the center button, which spins the wheel' },
  { name: 'landSpread', type: 'number', default: '0.7', description: "How far from the slice's middle it may stop: 0 always the middle, 1 up to the edge" },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'No spinning' },
  { name: 'labels', type: "'auto' | 'upright' | 'radial'", default: "'auto'", description: "How labels sit: upright (icon at the rim, label across the slice, up to two lines) or radial (hub to rim). 'auto' goes upright when every label fits that way" },
  { name: 'highlightResult', type: 'boolean', default: 'true', description: 'After a spin, dim the other slices so the result stands out, until the next spin' },
  { name: 'label', type: 'string', description: "Accessible name (defaults to the locale's)" },
]
const events: EventDef[] = [
  { name: 'spin-start', payload: 'index: number', description: 'A spin starts, with the slice it will stop on' },
  { name: 'tick', payload: 'index: number', description: 'Each slice passing under the pointer (play a click sound here)' },
  { name: 'end', payload: 'index: number, segment: SpinWheelSegment', description: 'The wheel stopped' },
]
const types: TypeDef[] = [
  {
    name: 'SpinWheelSegment',
    fields: [
      { name: 'label', type: 'string', description: 'Text on the slice' },
      { name: 'icon', type: 'string', description: 'A Material Symbols icon before the label' },
      { name: 'color', type: 'string', description: "An M3 role ('primary-container') or any CSS color; unset, the slices cycle through the containers" },
      { name: 'textColor', type: 'string', description: "Text color; unset, the role's on-color (black or white for a CSS color)" },
      { name: 'weight', type: 'number', description: 'Chance of winning when spin() picks the result (default 1); unused when you pass one' },
      { name: 'size', type: 'number', description: 'Relative size with sizeByWeight (defaults to the weight)' },
    ],
  },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MSpinWheel</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A prize wheel for giveaways and gamification. It decelerates like a real wheel and stops somewhere inside the
      winning slice, not dead center, with the pointer flapping at each slice it passes. Pass the result to
      <code>spin(index)</code> (from your server for anything that matters); without one it picks by each slice's
      <code>weight</code> with <code>crypto.getRandomValues</code>. The center is a real button and the result is
      announced to screen readers.
    </p>

    <ComponentDemo title="Prize Wheel" description="Tap the center. The grand prize has a fifth of the others' chance." :code="basicCode">
      <div class="flex w-full flex-col items-center gap-4">
        <MSpinWheel :segments="prizes" @spin-start="won = null" @end="(_i: number, seg: SpinWheelSegment) => (won = seg.label)" />
        <MChip v-if="won" icon="celebration">You won: {{ won }}</MChip>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Result From Your Server"
      description="spin(index) animates to the index you pass and resolves when the wheel stops. Here the “server” always answers Free coffee."
      :code="serverCode"
    >
      <div class="flex w-full flex-col items-center gap-4">
        <MSpinWheel ref="server" :segments="prizes" :center-button="false" :size="260" />
        <MButton icon="cloud" @click="spinFromServer">Spin (server decides)</MButton>
        <span v-if="serverResult" class="text-body-medium">Stopped on {{ serverResult }}</span>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Odds You Can See"
      description="size-by-weight makes each slice as big as its chance. Pointer on the right, a shorter spin, and tick counted below."
      :code="oddsCode"
    >
      <div class="flex w-full flex-col items-center gap-3">
        <MSpinWheel :segments="odds" size-by-weight pointer="right" :duration="3500" :size="260" @spin-start="ticks = 0" @tick="ticks++" />
        <span class="text-body-small text-on-surface-variant">Slices passed: {{ ticks }}</span>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Odds and Fairness</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><b>The wheel shows its odds only with <code>size-by-weight</code>.</b> With different weights and equal slices, the slices look equally likely when they aren't. Many countries require prize draws and loot boxes to publish their odds: size the slices by weight, or list the chances next to the wheel.</li>
      <li><b>Real money:</b> draw the result on your server (with a certified random number generator where the law asks for one) and pass it to the component, which only shows it. Nothing drawn in the browser can be trusted for a bet.</li>
    </ul>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots and Methods</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><code>#center</code>: the center button's content (<code>{ spinning }</code>)</li>
      <li><code>#pointer</code>: replaces the pointer</li>
      <li><code>spin(index?)</code>: spins to that slice (or a weighted pick) and resolves with it; while a spin runs, returns that spin</li>
      <li><code>reset()</code>: back to the starting angle</li>
    </ul>
    <h3 class="mb-3 mt-6 text-title-large font-medium">Types</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MSpinWheel" />
  </div>
</template>
