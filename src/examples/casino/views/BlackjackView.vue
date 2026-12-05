<script setup lang="ts">
/*
 * Blackjack on a felt table: bet with the chip rack, then Deal. Cards fly in from the shoe one by
 * one, the dealer's hole card turns over in 3D when it's their turn, and the result pays out
 * (3 to 2 on a blackjack). Hit, Stand and Double; the rules live in ../blackjack.ts.
 */
import { computed, onBeforeUnmount, ref } from 'vue'
import { MBetChip, MButton, MPlayingCard, MTooltip, useConfetti, useWindowSizeClass } from '@m3ui-vue/m3ui-vue'
import { dealerDraws, handValue, isBlackjack, newShoe, payout, settle, type Card, type Outcome } from '../blackjack'
import { chips, sleep, useCasino } from '../useCasino'
import ChipRack from '../components/ChipRack.vue'

const { balance, chip, stake, pay, record } = useCasino()
const { fire } = useConfetti()
const { widthClass } = useWindowSizeClass()
// Cards as big as the window allows: a phone, a tablet, a desktop
const cardWidth = computed(() => (widthClass.value === 'compact' ? 72 : widthClass.value === 'medium' ? 108 : 140))

type Phase = 'betting' | 'dealing' | 'player' | 'dealer' | 'done'
interface Dealt extends Card { down: boolean }

let shoe = newShoe()
const phase = ref<Phase>('betting')
const bet = ref(0)
const lastBet = ref(0)
const player = ref<Dealt[]>([])
const dealer = ref<Dealt[]>([])
const outcome = ref<Outcome | null>(null)
const won = ref(0)
let alive = true
onBeforeUnmount(() => (alive = false))

const playerValue = computed(() => handValue(player.value))
const dealerValue = computed(() => handValue(dealer.value.filter((c) => !c.down)))
const label = (v: { total: number; soft: boolean }, cards: unknown[]) =>
  cards.length === 0 ? '' : v.soft && v.total < 21 ? `${v.total - 10} / ${v.total}` : String(v.total)

function draw(down = false): Dealt {
  if (shoe.length < 52) shoe = newShoe()
  return { ...shoe.pop()!, down }
}

function addChip() {
  if (phase.value !== 'betting' && phase.value !== 'done') return
  if (phase.value === 'done') clearTable()
  if (bet.value + chip.value > balance.value) return
  bet.value += chip.value
}
function clearTable() {
  player.value = []
  dealer.value = []
  outcome.value = null
  won.value = 0
  phase.value = 'betting'
}
function rebet() {
  clearTable()
  bet.value = Math.min(lastBet.value, balance.value)
}

async function deal() {
  if (!bet.value || !stake(bet.value)) return
  lastBet.value = bet.value
  player.value = []
  dealer.value = []
  outcome.value = null
  phase.value = 'dealing'
  for (const [hand, down] of [[player, false], [dealer, false], [player, false], [dealer, true]] as const) {
    hand.value = [...hand.value, draw(down)]
    await sleep(380)
    if (!alive) return
  }
  if (isBlackjack(player.value) || isBlackjack(dealer.value)) return finish()
  phase.value = 'player'
}

async function hit() {
  if (phase.value !== 'player') return
  player.value = [...player.value, draw()]
  await sleep(300)
  if (playerValue.value.total > 21) finish()
  else if (playerValue.value.total === 21) stand()
}

async function double() {
  if (phase.value !== 'player' || player.value.length !== 2 || !stake(bet.value)) return
  bet.value *= 2
  phase.value = 'dealing'
  player.value = [...player.value, draw()]
  await sleep(450)
  if (playerValue.value.total > 21) finish()
  else stand()
}

async function stand() {
  phase.value = 'dealer'
  await revealHole()
  while (dealerDraws(dealer.value)) {
    await sleep(650)
    if (!alive) return
    dealer.value = [...dealer.value, draw()]
  }
  await sleep(400)
  finish()
}

async function revealHole() {
  if (!dealer.value.some((c) => c.down)) return
  dealer.value = dealer.value.map((c) => ({ ...c, down: false }))
  await sleep(500)
}

async function finish() {
  phase.value = 'dealer'
  // A bust ends the hand without showing the hole card being needed, but it's turned over anyway
  await revealHole()
  const o = settle(player.value, dealer.value)
  const back = payout(o, bet.value)
  pay(back)
  outcome.value = o
  won.value = back - bet.value
  record('Blackjack', won.value, RESULT[o].title)
  phase.value = 'done'
  if (o === 'blackjack' || (o === 'win' && bet.value >= 100)) fire({ from: 'top' })
  bet.value = 0
}

const RESULT: Record<Outcome, { title: string; tone: string }> = {
  blackjack: { title: 'Blackjack!', tone: 'bg-tertiary text-on-tertiary' },
  win: { title: 'You win', tone: 'bg-primary text-on-primary' },
  push: { title: 'Push', tone: 'bg-secondary-container text-on-secondary-container' },
  lose: { title: 'Dealer wins', tone: 'bg-surface-container-highest text-on-surface' },
  bust: { title: 'Bust', tone: 'bg-error text-on-error' },
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-4 p-3 sm:p-6">
    <!-- The table -->
    <section class="cas-felt relative flex min-h-[32rem] flex-col items-center justify-between overflow-hidden rounded-[2rem] px-3 py-6 sm:min-h-[40rem] sm:rounded-[3rem] lg:min-h-[46rem]">
      <p class="cas-display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[clamp(1rem,3.2vw,1.6rem)] leading-tight text-white/15">
        Blackjack pays 3 to 2<br /><span class="text-[0.6em] tracking-[0.3em] uppercase">Dealer stands on all 17s</span>
      </p>

      <!-- Dealer -->
      <div class="flex flex-col items-center gap-2">
        <span class="cas-score" :class="!dealer.length && 'invisible'">Dealer · {{ label(dealerValue, dealer) }}</span>
        <TransitionGroup tag="div" name="cas-deal" class="flex min-h-[7rem] justify-center">
          <MPlayingCard
            v-for="(c, i) in dealer"
            :key="c.id"
            :rank="c.rank"
            :suit="c.suit"
            :face-down="c.down"
            :width="cardWidth"
            back-color="primary"
            class="cas-card"
            :style="{ marginInlineStart: i ? `-${cardWidth * 0.42}px` : 0 }"
          />
        </TransitionGroup>
      </div>

      <!-- Result, floating over the middle of the table -->
      <div class="pointer-events-none absolute inset-0 z-10 grid place-items-center">
        <Transition name="cas-pop">
          <div v-if="outcome" class="flex flex-col items-center gap-1 rounded-[1.75rem] px-6 py-3 shadow-elevation-3" :class="RESULT[outcome].tone">
            <span class="cas-display text-headline-medium">{{ RESULT[outcome].title }}</span>
            <span class="text-label-large">{{ won > 0 ? `+${chips(won)} chips` : won < 0 ? `${chips(won)} chips` : 'Stake returned' }}</span>
          </div>
        </Transition>
      </div>

      <!-- Player -->
      <div class="flex flex-col items-center gap-2">
        <TransitionGroup tag="div" name="cas-deal" class="flex min-h-[7rem] justify-center">
          <MPlayingCard
            v-for="(c, i) in player"
            :key="c.id"
            :rank="c.rank"
            :suit="c.suit"
            :width="cardWidth"
            class="cas-card"
            :style="{ marginInlineStart: i ? `-${cardWidth * 0.42}px` : 0 }"
          />
        </TransitionGroup>
        <span class="cas-score" :class="!player.length && 'invisible'">You · {{ label(playerValue, player) }}</span>

        <!-- The bet circle: tap it to add the chip picked in the rack -->
        <button
        type="button"
        class="cas-spot mt-2"
        :disabled="phase !== 'betting' && phase !== 'done'"
        :aria-label="`Bet ${bet} chips. Add ${chip}`"
        @click="addChip"
      >
        <MBetChip v-if="bet" :value="bet" :stack="Math.min(6, Math.ceil(bet / 100))" :size="52" />
        <span v-else class="text-label-medium text-white/70">Tap to bet</span>
        </button>
      </div>
    </section>

    <!-- Controls -->
    <section class="flex flex-col items-center gap-4 rounded-[1.75rem] bg-surface-container p-4">
      <template v-if="phase === 'betting' || phase === 'done'">
        <ChipRack :size="widthClass === 'compact' ? 48 : 60" />
        <div class="flex flex-wrap justify-center gap-2">
          <MButton variant="text" icon="close" :disabled="!bet" @click="bet = 0">Clear</MButton>
          <MButton v-if="lastBet && !bet" variant="tonal" icon="replay" :disabled="lastBet > balance" @click="rebet">Rebet {{ lastBet }}</MButton>
          <MButton icon="playing_cards" size="md" :disabled="!bet" @click="deal">Deal</MButton>
        </div>
      </template>
      <div v-else class="flex flex-wrap justify-center gap-2">
        <MButton variant="tonal" icon="add" :disabled="phase !== 'player'" @click="hit">Hit</MButton>
        <MButton icon="back_hand" :disabled="phase !== 'player'" @click="stand">Stand</MButton>
        <MTooltip text="Double the bet, take one card and stand" placement="top">
          <MButton variant="outlined" icon="exposure_plus_2" :disabled="phase !== 'player' || player.length !== 2 || bet > balance" @click="double">Double</MButton>
        </MTooltip>
      </div>
    </section>
  </div>
</template>
