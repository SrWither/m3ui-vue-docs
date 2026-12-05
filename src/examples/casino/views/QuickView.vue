<script setup lang="ts">
/*
 * Three quick games, each in its own card:
 * - Over / Under: two dice; under 7 or over 7 pay even money, exactly 7 pays 4 to 1
 * - Coin toss: call it, double or nothing
 * - Scratch ticket: buy one for 20, the prize is drawn when it's bought and sits under the cover
 */
import { computed, ref } from 'vue'
import { MButton, MCoinFlip, MDice, MIcon, MScratchCard, MSegmentedButton, useConfetti, useWindowSizeClass } from '@m3ui-vue/m3ui-vue'
import type { CoinSide } from '@m3ui-vue/m3ui-vue'
import { chips, useCasino } from '../useCasino'

const { balance, stake, pay, record } = useCasino()
const { fire } = useConfetti()

// ── Over / Under 7 ─────────────────────────────────────────────────────────────────────────
type Call = 'under' | 'seven' | 'over'
// Bigger dice and coin once there's room for them
const { widthClass } = useWindowSizeClass()
const roomy = computed(() => widthClass.value !== 'compact')

const dice = ref<InstanceType<typeof MDice>>()
const faces = ref([3, 4])
const call = ref<Call>('over')
const diceBet = ref(25)
const rolling = ref(false)
const diceResult = ref<{ sum: number; won: number } | null>(null)
const calls = [
  { value: 'under', label: 'Under 7', icon: 'south' },
  { value: 'seven', label: '7 · 4:1', icon: 'target' },
  { value: 'over', label: 'Over 7', icon: 'north' },
]
async function roll() {
  if (rolling.value || !dice.value || !stake(diceBet.value)) return
  rolling.value = true
  diceResult.value = null
  const [a, b] = await dice.value.roll()
  const sum = a! + b!
  const hit = (call.value === 'under' && sum < 7) || (call.value === 'over' && sum > 7) || (call.value === 'seven' && sum === 7)
  const back = hit ? diceBet.value * (call.value === 'seven' ? 5 : 2) : 0
  pay(back)
  record('Dice', back - diceBet.value, `${a} + ${b} = ${sum}`)
  diceResult.value = { sum, won: back }
  rolling.value = false
}

// ── Coin toss ──────────────────────────────────────────────────────────────────────────────
const coin = ref<InstanceType<typeof MCoinFlip>>()
const side = ref<CoinSide>('heads')
const coinBet = ref(25)
const tossing = ref(false)
const coinResult = ref<{ side: CoinSide; won: boolean } | null>(null)
async function toss(guess: CoinSide) {
  if (tossing.value || !coin.value || !stake(coinBet.value)) return
  tossing.value = true
  coinResult.value = null
  const landed = await coin.value.flip()
  const won = landed === guess
  if (won) pay(coinBet.value * 2)
  record('Coin', won ? coinBet.value : -coinBet.value, `Called ${guess}, landed ${landed}`)
  coinResult.value = { side: landed, won }
  tossing.value = false
}

// ── Scratch ticket ─────────────────────────────────────────────────────────────────────────
const TICKET = 20
const PRIZES = [
  { amount: 0, weight: 52 },
  { amount: 10, weight: 20 },
  { amount: 20, weight: 14 },
  { amount: 50, weight: 9 },
  { amount: 200, weight: 4 },
  { amount: 1000, weight: 1 },
]
const card = ref<InstanceType<typeof MScratchCard>>()
const ticket = ref<{ prize: number; revealed: boolean } | null>(null)
function drawPrize() {
  const r = new Uint32Array(1)
  crypto.getRandomValues(r)
  let n = (r[0]! / 2 ** 32) * PRIZES.reduce((s, p) => s + p.weight, 0)
  for (const p of PRIZES) if ((n -= p.weight) < 0) return p.amount
  return 0
}
function buy() {
  if (!stake(TICKET)) return
  ticket.value = { prize: drawPrize(), revealed: false }
  card.value?.reset()
}
function revealed() {
  if (!ticket.value || ticket.value.revealed) return
  ticket.value.revealed = true
  pay(ticket.value.prize)
  record('Scratch', ticket.value.prize - TICKET, ticket.value.prize ? `Won ${ticket.value.prize}` : 'No prize')
  if (ticket.value.prize >= 200) fire({ from: 'top' })
}
const ticketOpen = computed(() => ticket.value && !ticket.value.revealed)
</script>

<template>
  <div class="mx-auto grid w-full max-w-7xl gap-4 p-3 sm:p-6 md:grid-cols-2 xl:grid-cols-3">
    <!-- Over / Under -->
    <section class="cas-game flex flex-col items-center gap-4 bg-primary-container text-on-primary-container">
      <header class="flex w-full items-center gap-2">
        <MIcon name="casino" filled />
        <h2 class="cas-display flex-1 text-headline-small">Over / Under</h2>
      </header>
      <div class="cas-felt grid h-40 w-full place-items-center rounded-[1.5rem] sm:h-56">
        <MDice ref="dice" v-model="faces" :count="2" :size="roomy ? 88 : 64" :roll-on-click="false" />
      </div>
      <p class="min-h-6 text-body-medium" aria-live="polite">
        <template v-if="diceResult">
          Rolled <b>{{ diceResult.sum }}</b> · {{ diceResult.won ? `+${chips(diceResult.won)}` : 'missed' }}
        </template>
        <template v-else>Call the total of two dice</template>
      </p>
      <MSegmentedButton v-model="call" :options="calls" density="compact" aria-label="Your call" />
      <div class="flex items-center gap-2">
        <MButton variant="text" icon="remove" :disabled="diceBet <= 5" aria-label="Less" @click="diceBet = Math.max(5, diceBet - 5)" />
        <span class="w-12 text-center text-title-medium tabular-nums">{{ diceBet }}</span>
        <MButton variant="text" icon="add" :disabled="diceBet + 5 > balance" aria-label="More" @click="diceBet += 5" />
        <MButton icon="casino" :loading="rolling" :disabled="rolling || diceBet > balance" @click="roll">Roll</MButton>
      </div>
    </section>

    <!-- Coin toss -->
    <section class="cas-game flex flex-col items-center gap-4 bg-tertiary-container text-on-tertiary-container">
      <header class="flex w-full items-center gap-2">
        <MIcon name="toll" filled />
        <h2 class="cas-display flex-1 text-headline-small">Coin Toss</h2>
      </header>
      <div class="grid h-40 w-full place-items-center pt-6 sm:h-56">
        <MCoinFlip ref="coin" v-model="side" :size="roomy ? 136 : 96" :flip-on-click="false" />
      </div>
      <p class="min-h-6 text-body-medium" aria-live="polite">
        <template v-if="coinResult">
          {{ coinResult.side === 'heads' ? 'Heads' : 'Tails' }} · {{ coinResult.won ? `+${chips(coinBet)}` : 'lost' }}
        </template>
        <template v-else>Double or nothing</template>
      </p>
      <div class="flex items-center gap-2">
        <MButton variant="text" icon="remove" :disabled="coinBet <= 5" aria-label="Less" @click="coinBet = Math.max(5, coinBet - 5)" />
        <span class="w-12 text-center text-title-medium tabular-nums">{{ coinBet }}</span>
        <MButton variant="text" icon="add" :disabled="coinBet + 5 > balance" aria-label="More" @click="coinBet += 5" />
      </div>
      <div class="flex gap-2">
        <MButton variant="tonal" icon="crown" :disabled="tossing || coinBet > balance" @click="toss('heads')">Heads</MButton>
        <MButton variant="tonal" icon="eco" :disabled="tossing || coinBet > balance" @click="toss('tails')">Tails</MButton>
      </div>
    </section>

    <!-- Scratch ticket -->
    <section class="cas-game flex flex-col items-center gap-4 bg-secondary-container text-on-secondary-container md:col-span-2 xl:col-span-1">
      <header class="flex w-full items-center gap-2">
        <MIcon name="confirmation_number" filled />
        <h2 class="cas-display flex-1 text-headline-small">Golden Ticket</h2>
      </header>
      <MScratchCard
        ref="card"
        class="h-40 w-full max-w-sm rounded-[1.5rem] sm:h-56"
        cover-color="tertiary"
        :hint="ticketOpen ? 'Scratch here' : ''"
        :disabled="!ticketOpen"
        @revealed="revealed"
      >
        <div class="flex h-full flex-col items-center justify-center gap-1 bg-surface text-on-surface">
          <template v-if="ticket">
            <MIcon :name="ticket.prize ? 'paid' : 'sentiment_neutral'" :size="32" filled :class="ticket.prize ? 'text-tertiary' : 'text-on-surface-variant'" />
            <span class="cas-display text-headline-medium">{{ ticket.prize ? `${chips(ticket.prize)} chips` : 'No prize' }}</span>
          </template>
          <span v-else class="text-body-medium text-on-surface-variant">Buy a ticket to play</span>
        </div>
        <template v-if="!ticket" #cover>
          <div class="flex h-full flex-col items-center justify-center gap-1 text-on-tertiary">
            <MIcon name="auto_awesome" :size="28" filled />
            <span class="cas-display text-title-large">Up to 1,000</span>
          </div>
        </template>
      </MScratchCard>
      <p class="min-h-6 text-body-medium">{{ ticketOpen ? 'Scratch to reveal' : `Win up to 1,000 · ${TICKET} a ticket` }}</p>
      <MButton icon="confirmation_number" :disabled="!!ticketOpen || balance < TICKET" @click="buy">Buy ticket · {{ TICKET }}</MButton>
    </section>
  </div>
</template>
