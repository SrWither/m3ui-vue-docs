<script setup lang="ts">
import { computed, ref } from 'vue'
import { MRouletteTable, MRoulette, MBetChip, MButton, MSegmentedButton, settleRoulette } from '@m3ui-vue/m3ui-vue'
import type { RouletteBet, RouletteNumber } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const denominations = [1, 5, 25, 100, 500]
const chip = ref(5)
const bets = ref<RouletteBet[]>([])
const balance = ref(1000)
const staked = computed(() => bets.value.reduce((s, b) => s + b.amount, 0))
const wheel = ref<InstanceType<typeof MRoulette>>()
const spinning = ref(false)
const result = ref<RouletteNumber | null>(null)
const message = ref('')
const orientation = ref<'horizontal' | 'vertical'>('horizontal')

async function play() {
  if (!bets.value.length) return
  spinning.value = true
  result.value = null
  message.value = ''
  balance.value -= staked.value
  const n = await wheel.value!.spin()
  const r = settleRoulette(bets.value, n)
  balance.value += r.returned
  result.value = n
  message.value = !r.returned ? `${n}: no luck (−${r.staked})`
    : `${n}: ${r.winners.length} winning bet${r.winners.length > 1 ? 's' : ''} pay ${r.returned} (net ${r.net >= 0 ? '+' : '−'}${Math.abs(r.net)})`
  spinning.value = false
}
function next() {
  result.value = null
  message.value = ''
  bets.value = []
}

const code = `<script setup lang="ts">
import { MRouletteTable, MRoulette, MBetChip, settleRoulette, type RouletteBet } from '@m3ui-vue/m3ui-vue'

const chip = ref(5)
const bets = ref<RouletteBet[]>([])
const result = ref<RouletteNumber | null>(null)

async function play() {
  const n = await wheel.value!.spin()        // or the number your server drew
  const { returned, net } = settleRoulette(bets.value, n) // run the same on the server
  result.value = n
}
<\/script>

<template>
  <MRoulette ref="wheel" :size="220" />
  <div class="flex gap-2">
    <MBetChip v-for="v in [1, 5, 25, 100, 500]" :key="v" :value="v" :selected="chip === v" @click="chip = v" />
  </div>
  <MRouletteTable v-model="bets" :chip-value="chip" :highlight="result" :disabled="spinning" />
</template>`

const props: PropDef[] = [
  { name: 'modelValue', type: 'RouletteBet[]', default: '[]', description: 'The bets on the table (v-model)' },
  { name: 'variant', type: "'european' | 'american'", default: "'european'", description: 'The American table adds 00, its splits and the top line (0, 00, 1, 2, 3)' },
  { name: 'chipValue', type: 'number', default: '1', description: 'What one tap bets' },
  { name: 'maxBet', type: 'number', description: 'Most one spot may hold' },
  { name: 'insideBets', type: 'boolean', default: 'true', description: 'The tap zones between numbers: splits, corners, streets, lines' },
  { name: 'highlight', type: 'RouletteNumber | null', default: 'null', description: 'The winning number: lights it, every box covering it and their chips' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'No betting (while the wheel spins)' },
  { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Vertical puts 0 on top and the outside bets on the side, for phones' },
  { name: 'colors', type: 'Partial<Record<…>>', description: 'Pocket colors, as in MRoulette' },
]
const events: EventDef[] = [
  { name: 'update:modelValue', payload: 'bets: RouletteBet[]', description: 'A chip was added or taken back' },
  { name: 'bet', payload: 'bet: RouletteBet, amount: number', description: 'The spot after the change, and the amount added (negative when taken)' },
]
const types: TypeDef[] = [
  {
    name: 'RouletteBet',
    fields: [
      { name: 'kind', type: 'RouletteBetKind', description: "'straight' | 'split' | 'street' | 'trio' | 'corner' | 'first-four' | 'top-line' | 'line' | 'column' | 'dozen' | 'low' | 'high' | 'even' | 'odd' | 'red' | 'black'" },
      { name: 'numbers', type: 'RouletteNumber[]', description: 'The numbers it covers' },
      { name: 'amount', type: 'number', description: 'Chips on it' },
    ],
  },
  {
    name: 'settleRoulette(bets, number)',
    description: 'Pure, so your server can run the same math',
    fields: [
      { name: 'staked', type: 'number', description: 'Everything bet' },
      { name: 'returned', type: 'number', description: 'Winning stakes plus winnings (35:1, 17:1, 11:1, 8:1, 6:1, 5:1, 2:1, 1:1)' },
      { name: 'net', type: 'number', description: 'returned − staked' },
      { name: 'winners', type: 'RouletteBet[]', description: 'The bets that won' },
    ],
  },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MRouletteTable</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      The roulette betting layout. Tap a number, the line between two (split), the corner of four, a column's bottom
      edge (street) or between two (line), or any outside box, and a chip of <code>chipValue</code> lands there. Right
      click or long press takes one back. Bets are a <code>v-model</code> of <code>RouletteBet</code>, which
      <code>settleRoulette()</code> pays out at the standard rates. <code>highlight</code> lights the winning number
      and every bet covering it.
    </p>

    <ComponentDemo title="A Full Round" description="Pick a chip, place bets, spin. Play money: balance starts at 1000." :code="code">
      <div class="flex w-full flex-col items-center gap-4">
        <MSegmentedButton v-model="orientation" :options="[{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }]" />
        <div class="flex flex-wrap items-center justify-center gap-6">
          <MRoulette ref="wheel" :size="200" />
          <div class="flex flex-col gap-2 text-body-medium">
            <span>Balance: <b>{{ balance }}</b></span>
            <span>On the table: <b>{{ staked }}</b></span>
            <span v-if="message" class="font-medium text-primary">{{ message }}</span>
          </div>
        </div>
        <div class="flex gap-2" role="radiogroup" aria-label="Chip value">
          <MBetChip v-for="v in denominations" :key="v" :value="v" :selected="chip === v" :size="44" @click="chip = v" />
        </div>
        <MRouletteTable
          v-model="bets"
          :chip-value="chip"
          :highlight="result"
          :disabled="spinning || result !== null"
          :orientation="orientation"
          :class="orientation === 'vertical' ? 'w-56' : 'w-full max-w-3xl'"
        />
        <div class="flex gap-2">
          <MButton v-if="result === null" icon="casino" :disabled="spinning || !bets.length" @click="play">Spin</MButton>
          <MButton v-else icon="refresh" @click="next">New round</MButton>
          <MButton variant="text" :disabled="spinning || result !== null || !bets.length" @click="bets = []">Clear bets</MButton>
        </div>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Odds and Fairness</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><code>settleRoulette()</code> pays the standard rates; run the same function on your server with the number it drew, and treat the client's result as display only.</li>
      <li><b>Real money:</b> draw the result on your server (with a certified random number generator where the law asks for one) and pass it to the component, which only shows it. Nothing drawn in the browser can be trusted for a bet.</li>
    </ul>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Methods and Helpers</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><code>clear()</code> (template ref): takes every chip off</li>
      <li><code>outsideNumbers(kind, index?)</code>, <code>roulettePayoutRate(bet)</code>, <code>rouletteBetKey(bet)</code>: build and merge bets of your own</li>
    </ul>
    <h3 class="mb-3 mt-6 text-title-large font-medium">Types</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MRouletteTable" />
  </div>
</template>
