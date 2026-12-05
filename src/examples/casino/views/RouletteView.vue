<script setup lang="ts">
/*
 * European roulette: chips go on the layout (MRouletteTable, every inside and outside bet), Spin
 * takes the stake, MRoulette draws the number and settleRoulette() pays the standard rates. The
 * last numbers show as a strip of colored dots; Rebet puts the previous spin's chips back.
 */
import { computed, ref } from 'vue'
import { MButton, MRoulette, MRouletteTable, rouletteColor, settleRoulette, useConfetti, useToast, useWindowSizeClass } from '@m3ui-vue/m3ui-vue'
import type { RouletteBet, RouletteNumber } from '@m3ui-vue/m3ui-vue'
import { chips, useCasino } from '../useCasino'
import ChipRack from '../components/ChipRack.vue'

const { balance, chip, stake, pay, record } = useCasino()
const { fire } = useConfetti()
const toast = useToast()
const { widthClass } = useWindowSizeClass()
const compact = computed(() => widthClass.value === 'compact')

const wheel = ref<InstanceType<typeof MRoulette>>()
const bets = ref<RouletteBet[]>([])
const previous = ref<RouletteBet[]>([])
const result = ref<RouletteNumber | null>(null)
const history = ref<RouletteNumber[]>([])
const spinning = ref(false)
const message = ref('Place your chips, then spin')

const staked = computed(() => bets.value.reduce((s, b) => s + b.amount, 0))

async function spin() {
  if (!staked.value || spinning.value || !wheel.value) return
  if (!stake(staked.value)) {
    toast.error(`Not enough chips: these bets need ${chips(staked.value)}`)
    return
  }
  spinning.value = true
  result.value = null
  message.value = 'No more bets'
  const n = await wheel.value.spin()
  const s = settleRoulette(bets.value, n)
  pay(s.returned)
  result.value = n
  history.value = [n, ...history.value].slice(0, 14)
  record('Roulette', s.net, `${n} ${rouletteColor(n)}`)
  message.value = s.returned
    ? `${n} ${rouletteColor(n)} · ${s.winners.length} winning bet${s.winners.length > 1 ? 's' : ''}, +${chips(s.returned)}`
    : `${n} ${rouletteColor(n)} · no luck this time`
  if (s.net >= 200) fire({ from: 'top' })
  previous.value = bets.value
  bets.value = []
  spinning.value = false
}

function rebet() {
  bets.value = previous.value.map((b) => ({ ...b }))
}

const dot: Record<string, string> = { red: 'bg-[#c62828] text-white', black: 'bg-[#1d1b20] text-white', green: 'bg-[#2e7d32] text-white' }
</script>

<template>
  <div class="mx-auto flex w-full max-w-7xl flex-col gap-4 p-3 sm:p-6">
    <!-- Wheel on top, as big as the screen allows; last numbers and the spin button beside it (under it on phones) -->
    <section class="flex flex-col items-center gap-6 rounded-[2rem] bg-surface-container p-4 sm:p-8 lg:flex-row lg:justify-center lg:gap-16">
      <MRoulette ref="wheel" class="w-full max-w-[min(38rem,62vh)]" :duration="6500">
        <template #center>
          <span class="cas-display text-[clamp(1.6rem,4vh,2.6rem)] text-white drop-shadow">{{ result ?? '' }}</span>
        </template>
      </MRoulette>

      <div class="flex flex-col items-center gap-4 lg:w-80">
        <p class="min-h-[1.75rem] text-center text-title-medium text-on-surface-variant" aria-live="polite">{{ message }}</p>

        <div class="flex min-h-9 flex-wrap justify-center gap-1" aria-label="Last numbers">
          <TransitionGroup name="cas-dot">
            <span
              v-for="(n, i) in history"
              :key="history.length - i"
              class="grid h-9 min-w-9 place-items-center rounded-full px-1.5 text-label-large tabular-nums"
              :class="[dot[rouletteColor(n)], i === 0 && 'ring-2 ring-tertiary ring-offset-2 ring-offset-surface-container']"
            >{{ n }}</span>
          </TransitionGroup>
        </div>

        <div class="flex flex-wrap justify-center gap-2">
          <MButton variant="text" icon="close" :disabled="!bets.length || spinning" @click="bets = []">Clear</MButton>
          <MButton v-if="previous.length && !bets.length" variant="tonal" icon="replay" :disabled="spinning" @click="rebet">Rebet</MButton>
          <MButton size="md" icon="autorenew" :disabled="!staked || spinning" :loading="spinning" @click="spin">
            Spin{{ staked ? ` · ${chips(staked)}` : '' }}
          </MButton>
        </div>
      </div>
    </section>

    <!-- The layout and the chips -->
    <section class="flex min-w-0 flex-col items-center gap-4 rounded-[2rem] bg-surface-container-low p-3 sm:p-6">
      <div class="cas-felt w-full rounded-[1.5rem] p-2 sm:p-4" :class="compact && 'max-w-[22rem]'">
        <MRouletteTable
          v-model="bets"
          :chip-value="chip"
          :highlight="result"
          :disabled="spinning"
          :orientation="compact ? 'vertical' : 'horizontal'"
        />
      </div>
      <ChipRack :size="compact ? 48 : 64" />
      <p class="text-center text-body-medium text-on-surface-variant">
        Tap a number, line or corner to bet the chip picked above · long press or right click takes a chip back ·
        balance {{ chips(balance) }}
      </p>
    </section>
  </div>
</template>
