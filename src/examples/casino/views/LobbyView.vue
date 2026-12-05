<script setup lang="ts">
/*
 * The lobby: a greeting with the balance, the daily bonus wheel (once a day), a card for each
 * game with a little scene of it, and the latest results.
 */
import { ref } from 'vue'
import { MBetChip, MButton, MIcon, MPlayingCard, MShape, MSpinWheel, useConfetti } from '@m3ui-vue/m3ui-vue'
import type { SpinWheelSegment } from '@m3ui-vue/m3ui-vue'
import { chips, useCasino, type Screen } from '../useCasino'

const { screen, balance, log, bonusReady, claimBonus, topUp } = useCasino()
const { fire } = useConfetti()

// The bonus wheel shows its odds: sizeByWeight draws each slice as big as its chance
const segments: (SpinWheelSegment & { amount: number })[] = [
  { label: '50', amount: 50, weight: 30, color: 'primary-container' },
  { label: '100', amount: 100, weight: 25, color: 'secondary-container' },
  { label: '150', amount: 150, weight: 18, color: 'tertiary-container' },
  { label: '250', amount: 250, weight: 14, color: 'primary-container' },
  { label: '500', amount: 500, weight: 9, color: 'secondary-container' },
  { label: '1K', icon: 'diamond', amount: 1000, weight: 4, color: 'tertiary' },
]
const wheel = ref<InstanceType<typeof MSpinWheel>>()
const bonus = ref<number | null>(null)
const spinning = ref(false)
async function spinBonus() {
  if (!bonusReady.value || spinning.value || !wheel.value) return
  spinning.value = true
  const i = await wheel.value.spin()
  bonus.value = segments[i]!.amount
  claimBonus(bonus.value)
  if (bonus.value >= 250) fire({ from: 'top' })
  spinning.value = false
}

const games: { id: Screen; title: string; text: string; tone: string }[] = [
  { id: 'blackjack', title: 'Blackjack', text: 'Beat the dealer to 21. Blackjack pays 3 to 2.', tone: 'bg-primary-container text-on-primary-container' },
  { id: 'roulette', title: 'Roulette', text: 'European wheel, every bet on the layout.', tone: 'bg-tertiary-container text-on-tertiary-container' },
  { id: 'slots', title: 'Lucky Sevens', text: 'Three reels, a paytable with real odds.', tone: 'bg-secondary-container text-on-secondary-container' },
  { id: 'quick', title: 'Quick games', text: 'Over / Under dice, a coin toss and scratch tickets.', tone: 'bg-surface-container-highest text-on-surface' },
]

const hour = new Date().getHours()
const greeting = hour < 12 ? 'Good morning' : hour < 19 ? 'Good afternoon' : 'Good evening'
const ago = (t: number) => {
  const s = Math.round((Date.now() - t) / 1000)
  return s < 60 ? 'just now' : `${Math.round(s / 60)} min ago`
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-6 p-3 sm:p-6">
    <!-- Hero + bonus wheel -->
    <section class="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <div class="cas-felt relative flex min-h-64 flex-col justify-end overflow-hidden rounded-[2.5rem] p-6 text-white sm:p-8">
        <!-- Decoration: a fan of cards and a stack of chips -->
        <div class="pointer-events-none absolute -end-4 -top-2 flex sm:end-6 sm:top-6" aria-hidden="true">
          <MPlayingCard rank="A" suit="spades" :width="78" class="origin-bottom -rotate-12" />
          <MPlayingCard rank="K" suit="hearts" :width="78" class="-ms-10 origin-bottom" />
          <MPlayingCard rank="Q" suit="diamonds" :width="78" class="-ms-10 origin-bottom rotate-12" />
        </div>
        <div class="pointer-events-none absolute end-36 bottom-6 hidden gap-2 sm:flex" aria-hidden="true">
          <MBetChip :value="100" :stack="5" :size="44" />
          <MBetChip :value="500" :stack="3" :size="44" />
        </div>
        <p class="text-label-large tracking-[0.2em] text-white/70 uppercase">{{ greeting }}</p>
        <h1 class="cas-display mt-1 text-display-small leading-none sm:text-display-medium">Welcome to Fortuna</h1>
        <p class="mt-3 max-w-md text-body-large text-white/80">
          You have <b class="text-white">{{ chips(balance) }}</b> play chips. Pick a table, or spin the wheel for today's bonus.
        </p>
        <div class="mt-5 flex flex-wrap gap-2">
          <MButton color="tertiary" icon="playing_cards" @click="screen = 'blackjack'">Play blackjack</MButton>
          <MButton v-if="balance < 25" variant="tonal" icon="savings" @click="topUp">Top up to 1,000</MButton>
        </div>
      </div>

      <div class="flex flex-col items-center gap-3 rounded-[2.5rem] bg-surface-container p-5">
        <div class="flex w-full items-center gap-2">
          <MShape shape="Sunny" class="h-8 w-8 text-tertiary" />
          <h2 class="cas-display flex-1 text-headline-small">Daily bonus</h2>
        </div>
        <MSpinWheel
          ref="wheel"
          :segments="segments"
          size-by-weight
          :center-button="false"
          :disabled="!bonusReady"
          class="w-full max-w-[15rem]"
        />
        <p class="min-h-6 text-center text-body-medium text-on-surface-variant" aria-live="polite">
          <template v-if="bonus">+{{ chips(bonus) }} chips. See you tomorrow!</template>
          <template v-else-if="!bonusReady">Already claimed today. Come back tomorrow</template>
          <template v-else>One free spin a day; slices are sized by their odds</template>
        </p>
        <MButton icon="redeem" :disabled="!bonusReady || spinning" :loading="spinning" @click="spinBonus">Spin for free</MButton>
      </div>
    </section>

    <!-- Games -->
    <section>
      <h2 class="mb-3 px-1 text-title-large">Tables</h2>
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          v-for="g in games"
          :key="g.id"
          type="button"
          class="cas-tile group flex flex-col overflow-hidden rounded-[2rem] text-start"
          :class="g.tone"
          @click="screen = g.id"
        >
          <!-- A small scene per game -->
          <span class="relative grid h-36 place-items-center overflow-hidden" aria-hidden="true">
            <span v-if="g.id === 'blackjack'" class="cas-tile-art flex">
              <MPlayingCard rank="A" suit="hearts" :width="64" class="-rotate-6" />
              <MPlayingCard rank="J" suit="spades" :width="64" class="-ms-6 rotate-6" />
            </span>
            <span v-else-if="g.id === 'roulette'" class="cas-tile-art relative grid h-28 w-28 place-items-center">
              <span class="cas-mini-wheel absolute inset-0 rounded-full" />
              <span class="relative h-10 w-10 rounded-full bg-[#a0712b] ring-4 ring-[#e9c46a]/70" />
            </span>
            <span v-else-if="g.id === 'slots'" class="cas-tile-art flex gap-1.5 rounded-2xl bg-surface p-2 shadow-elevation-1">
              <span v-for="n in 3" :key="n" class="cas-display grid h-14 w-11 place-items-center rounded-xl bg-surface-container text-[2rem] text-[#c62828]">7</span>
            </span>
            <span v-else class="cas-tile-art flex items-center gap-3">
              <MShape shape="Cookie4Sided" class="h-14 w-14 text-primary" />
              <MShape shape="Gem" class="h-16 w-16 text-tertiary" />
              <MShape shape="Clover4Leaf" class="h-12 w-12 text-secondary" />
            </span>
          </span>
          <span class="flex flex-col gap-1 p-5 pt-1">
            <span class="cas-display text-headline-small">{{ g.title }}</span>
            <span class="text-body-medium opacity-80">{{ g.text }}</span>
          </span>
        </button>
      </div>
    </section>

    <!-- Recent results -->
    <section class="rounded-[2rem] bg-surface-container-low p-4">
      <h2 class="mb-2 px-2 text-title-large">Recent</h2>
      <p v-if="!log.length" class="px-2 py-4 text-body-medium text-on-surface-variant">Your results show up here.</p>
      <TransitionGroup v-else tag="ul" name="cas-dot" class="flex flex-col">
        <li v-for="e in log.slice(0, 8)" :key="e.id" class="flex items-center gap-3 rounded-2xl px-2 py-2">
          <span class="grid h-10 w-10 place-items-center rounded-full" :class="e.net > 0 ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-highest text-on-surface-variant'">
            <MIcon :name="e.net > 0 ? 'trending_up' : e.net < 0 ? 'trending_down' : 'drag_handle'" :size="20" />
          </span>
          <span class="flex min-w-0 flex-1 flex-col">
            <span class="text-title-small">{{ e.game }}</span>
            <span class="truncate text-body-small text-on-surface-variant">{{ e.detail }} · {{ ago(e.at) }}</span>
          </span>
          <span class="text-title-medium tabular-nums" :class="e.net > 0 ? 'text-primary' : 'text-on-surface-variant'">{{ e.net > 0 ? '+' : '' }}{{ chips(e.net) }}</span>
        </li>
      </TransitionGroup>
    </section>

    <p class="pb-4 text-center text-body-small text-on-surface-variant">
      Fortuna is a demo with play chips: nothing here is money, and every result is drawn in your browser.
    </p>
  </div>
</template>
