<script setup lang="ts">
/*
 * A three-reel slot machine: pick the bet, spin, and the center line pays by the table beside it
 * (three of a kind, or two sevens). MSlotMachine draws the symbols by their weights; the paytable
 * shows those weights as odds, the way a fair machine should.
 */
import { computed, ref } from 'vue'
import { MButton, MIcon, MSegmentedButton, MSlotMachine, useConfetti, useWindowSizeClass } from '@m3ui-vue/m3ui-vue'
import type { SlotSymbol } from '@m3ui-vue/m3ui-vue'
import { chips, useCasino } from '../useCasino'

const { balance, stake, pay, record } = useCasino()
const { fire } = useConfetti()
const { widthClass } = useWindowSizeClass()
const symbolSize = computed(() => (widthClass.value === 'compact' ? 64 : widthClass.value === 'medium' ? 84 : 112))

const symbols: (SlotSymbol & { pays: number })[] = [
  { id: 'seven', label: 'Seven', text: '7', color: '#c62828', weight: 1, pays: 60 },
  { id: 'gem', label: 'Diamond', icon: 'diamond', color: 'primary', weight: 2, pays: 25 },
  { id: 'star', label: 'Star', icon: 'star', color: '#e0a000', weight: 3, pays: 12 },
  { id: 'heart', label: 'Heart', icon: 'favorite', color: 'error', weight: 4, pays: 8 },
  { id: 'clover', label: 'Clover', icon: 'psychiatry', color: '#2e7d32', weight: 5, pays: 5 },
  { id: 'bolt', label: 'Bolt', icon: 'bolt', color: 'tertiary', weight: 5, pays: 4 },
]
const TWO_SEVENS = 5

const total = symbols.reduce((s, x) => s + x.weight!, 0)
// Chance of three of a kind on the line: (weight / total)³
const odds = (w: number) => {
  const p = (w / total) ** 3
  return `1 in ${Math.round(1 / p).toLocaleString('en')}`
}

const machine = ref<InstanceType<typeof MSlotMachine>>()
const bets = [5, 10, 25, 50].map((v) => ({ value: v, label: String(v) }))
const bet = ref(10)
const spinning = ref(false)
const highlight = ref<boolean | number[]>(false)
const win = ref<number | null>(null)
const streak = ref(0)

function prize(ids: string[]) {
  const [a, b, c] = ids
  if (a === b && b === c) return { mult: symbols.find((s) => s.id === a)!.pays, reels: [0, 1, 2] }
  const sevens = ids.map((id, i) => (id === 'seven' ? i : -1)).filter((i) => i >= 0)
  if (sevens.length === 2) return { mult: TWO_SEVENS, reels: sevens }
  return { mult: 0, reels: [] }
}

async function spin() {
  if (spinning.value || !machine.value || !stake(bet.value)) return
  spinning.value = true
  highlight.value = false
  win.value = null
  const ids = await machine.value.spin()
  const { mult, reels } = prize(ids)
  const back = bet.value * mult
  pay(back)
  record('Slots', back - bet.value, ids.join(' '))
  win.value = back
  highlight.value = reels.length ? reels : false
  streak.value = back ? 0 : streak.value + 1
  if (mult >= 12) fire({ from: 'top' })
  spinning.value = false
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-4 p-3 sm:p-6 md:flex-row md:items-start">
    <section class="cas-cabinet flex flex-1 flex-col items-center gap-5 rounded-[2.5rem] p-5 sm:p-8">
      <div class="flex items-center gap-2 text-on-tertiary-container">
        <MIcon name="star" filled :size="20" />
        <span class="cas-display text-headline-small">Lucky Sevens</span>
        <MIcon name="star" filled :size="20" />
      </div>

      <MSlotMachine
        ref="machine"
        :symbols="symbols"
        :symbol-size="symbolSize"
        :highlight="highlight"
        :spin-button="false"
        :duration="1600"
        :stagger="380"
        class="rounded-[1.75rem] bg-surface p-2 shadow-elevation-2"
      />

      <div class="min-h-[2.5rem] text-center" aria-live="polite">
        <Transition name="cas-pop" mode="out-in">
          <span v-if="win" :key="'w' + win" class="cas-display text-headline-medium text-tertiary">+{{ chips(win) }}</span>
          <span v-else-if="win === 0" key="l" class="text-body-medium text-on-surface-variant">{{ streak > 4 ? 'The reels are warming up…' : 'No win on the line' }}</span>
          <span v-else key="h" class="text-body-medium text-on-surface-variant">Three of a kind on the line wins</span>
        </Transition>
      </div>

      <MSegmentedButton v-model="bet" :options="bets" density="compact" aria-label="Bet per spin" />
      <MButton size="lg" icon="casino" :disabled="spinning || bet > balance" :loading="spinning" @click="spin">Spin · {{ bet }}</MButton>
    </section>

    <!-- Paytable, with the real odds of each line -->
    <section class="flex flex-col gap-1 rounded-[2rem] bg-surface-container p-4 md:w-72">
      <h2 class="mb-1 px-2 text-title-medium">Paytable</h2>
      <div v-for="s in symbols" :key="s.id" class="flex items-center gap-3 rounded-2xl px-2 py-1.5 hover:bg-on-surface/5">
        <span class="flex gap-0.5">
          <span v-for="n in 3" :key="n" class="grid h-7 w-7 place-items-center rounded-lg bg-surface text-title-medium font-bold" :style="{ color: s.color!.startsWith('#') ? s.color : `var(--color-${s.color})` }">
            <MIcon v-if="s.icon" :name="s.icon" :size="18" filled />
            <template v-else>{{ s.text }}</template>
          </span>
        </span>
        <span class="flex flex-1 flex-col">
          <span class="text-title-small tabular-nums">× {{ s.pays }}</span>
          <span class="text-body-small text-on-surface-variant">{{ odds(s.weight!) }}</span>
        </span>
      </div>
      <div class="flex items-center gap-3 rounded-2xl px-2 py-1.5">
        <span class="flex gap-0.5">
          <span v-for="n in 2" :key="n" class="grid h-7 w-7 place-items-center rounded-lg bg-surface text-title-medium font-bold text-[#c62828]">7</span>
          <span class="grid h-7 w-7 place-items-center rounded-lg bg-surface text-on-surface-variant">·</span>
        </span>
        <span class="text-title-small">× {{ TWO_SEVENS }}</span>
      </div>
      <p class="mt-2 px-2 text-body-small text-on-surface-variant">Pays the bet times the multiplier, on the center line. Play chips only.</p>
    </section>
  </div>
</template>
