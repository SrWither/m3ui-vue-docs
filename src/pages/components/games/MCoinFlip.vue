<script setup lang="ts">
import { ref } from 'vue'
import { MCoinFlip, MButton, MIcon } from '@m3ui-vue/m3ui-vue'
import type { CoinSide } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'

const side = ref<CoinSide>('heads')
const tally = ref({ heads: 0, tails: 0 })
const kickoff = ref<InstanceType<typeof MCoinFlip>>()

const basicCode = `<script setup lang="ts">
const side = ref<CoinSide>('heads')
<\/script>

<template>
  <!-- Tap the coin -->
  <MCoinFlip v-model="side" @end="(s) => tally[s]++" />
</template>`

const customCode = `<MCoinFlip ref="coin" color="primary" :size="120" :flip-on-click="false">
  <template #heads><MIcon name="sports_soccer" :size="48" /> Home</template>
  <template #tails><MIcon name="flight" :size="48" /> Away</template>
</MCoinFlip>
<MButton @click="coin.flip()">Kick-off toss</MButton>`

const props: PropDef[] = [
  { name: 'modelValue', type: "'heads' | 'tails'", default: "'heads'", description: 'The side showing (v-model)' },
  { name: 'size', type: 'number', default: '96', description: 'Diameter in px' },
  { name: 'color', type: 'string', default: "'#d9a92e'", description: 'Coin color: an M3 role or any CSS color (gold by default)' },
  { name: 'headsIcon', type: 'string', default: "'crown'", description: 'Icon on heads' },
  { name: 'tailsIcon', type: 'string', default: "'eco'", description: 'Icon on tails' },
  { name: 'duration', type: 'number', default: '1600', description: 'Milliseconds in the air' },
  { name: 'flipOnClick', type: 'boolean', default: 'true', description: 'Tapping the coin tosses it (it is then a button)' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'No flipping' },
]
const events: EventDef[] = [
  { name: 'update:modelValue', payload: "side: 'heads' | 'tails'", description: 'The coin landed' },
  { name: 'flip-start', payload: "side: 'heads' | 'tails'", description: 'A toss starts, with the side it will land on' },
  { name: 'end', payload: "side: 'heads' | 'tails'", description: 'The coin landed' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MCoinFlip</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A coin tossed in 3D: it rises on a parabola, spins, grows as it nears the eye and lands. <code>flip('tails')</code>
      lands on that side; <code>flip()</code> draws one with <code>crypto.getRandomValues</code>. The words follow the
      app's language (Cara/Cruz, Pile/Face, Kopf/Zahl…), and <code>#heads</code>/<code>#tails</code> take any face.
    </p>

    <ComponentDemo title="Heads or Tails" description="Tap the coin; the tally counts the results." :code="basicCode">
      <div class="flex w-full flex-col items-center gap-3 pt-16">
        <MCoinFlip v-model="side" @end="(s: CoinSide) => tally[s]++" />
        <span class="text-body-medium text-on-surface-variant">Heads {{ tally.heads }} · Tails {{ tally.tails }}</span>
      </div>
    </ComponentDemo>

    <ComponentDemo title="Faces of Your Own" description="A kick-off toss with slots for each side, in the primary color." :code="customCode">
      <div class="flex w-full flex-col items-center gap-4 pt-20">
        <MCoinFlip ref="kickoff" color="primary" :size="120" :flip-on-click="false">
          <template #heads><MIcon name="sports_soccer" :size="48" /><span class="text-label-large">Home</span></template>
          <template #tails><MIcon name="flight" :size="48" /><span class="text-label-large">Away</span></template>
        </MCoinFlip>
        <MButton @click="kickoff?.flip()">Kick-off toss</MButton>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots and Methods</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><code>#heads</code>, <code>#tails</code>: the two faces</li>
      <li><code>flip(side?)</code>: tosses and resolves with the side it landed on</li>
    </ul>

    <ComponentPager current="MCoinFlip" />
  </div>
</template>
