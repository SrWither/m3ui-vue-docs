<script setup lang="ts">
/*
 * Casino example (Fortuna): a play-chip casino built only with m3ui-vue, around its games family.
 * - views/LobbyView.vue      greeting, daily bonus wheel (MSpinWheel), table cards, recent results
 * - views/BlackjackView.vue  blackjack on a felt table with MPlayingCard and MBetChip
 * - views/RouletteView.vue   MRoulette + MRouletteTable, paid with settleRoulette()
 * - views/SlotsView.vue      MSlotMachine with a paytable that shows the real odds
 * - views/QuickView.vue      Over / Under with MDice, a coin toss (MCoinFlip), scratch tickets (MScratchCard)
 * - useCasino.ts             screen, balance (localStorage), chip value, results log, daily bonus
 * - blackjack.ts             the shoe, hand values and the dealer's rule, with no Vue in them
 * The whole app wears a scheme built from an emerald seed (MScheme), in light and dark.
 */
import { computed, onMounted, ref } from 'vue'
import { MNavigationRail, MScheme, MShortNavigationBar, useWindowSizeClass } from '@m3ui-vue/m3ui-vue'
import type { NavRailItem, ShortNavBarItem } from '@m3ui-vue/m3ui-vue'
import { useCasino, type Screen } from './useCasino'
import TopBar from './components/TopBar.vue'
import LobbyView from './views/LobbyView.vue'
import BlackjackView from './views/BlackjackView.vue'
import RouletteView from './views/RouletteView.vue'
import SlotsView from './views/SlotsView.vue'
import QuickView from './views/QuickView.vue'

const { screen } = useCasino()
const { widthClass } = useWindowSizeClass()
const wide = computed(() => widthClass.value !== 'compact')

const views = { lobby: LobbyView, blackjack: BlackjackView, roulette: RouletteView, slots: SlotsView, quick: QuickView }
const items: (ShortNavBarItem & NavRailItem)[] = [
  { value: 'lobby', label: 'Lobby', icon: 'home' },
  { value: 'blackjack', label: 'Blackjack', icon: 'playing_cards' },
  { value: 'roulette', label: 'Roulette', icon: 'target' },
  { value: 'slots', label: 'Slots', icon: 'stars' },
  { value: 'quick', label: 'Quick', icon: 'casino' },
]
const current = computed({
  get: () => screen.value,
  set: (v: string | number) => (screen.value = v as Screen),
})

const scroller = ref<HTMLElement>()
const toTop = () => scroller.value?.scrollTo({ top: 0 })

// DM Serif Display for the headings: a high-contrast serif with a bit of old casino signage in it.
// Loaded here because fonts are the app's business, not the library's.
const FONT_ID = 'fortuna-font'
onMounted(() => {
  if (document.getElementById(FONT_ID)) return
  const link = document.createElement('link')
  link.id = FONT_ID
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap'
  document.head.appendChild(link)
})
</script>

<template>
  <MScheme seed="#0d7a55" variant="content" class="flex h-dvh overflow-hidden bg-surface text-on-surface">
    <MNavigationRail v-if="wide" v-model="current" :items="items" alignment="center" class="shrink-0" />

    <div class="flex min-w-0 flex-1 flex-col">
      <TopBar />
      <div ref="scroller" class="min-h-0 flex-1 overflow-y-auto">
        <Transition name="cas-page" mode="out-in" @after-leave="toTop">
          <KeepAlive>
            <component :is="views[screen]" :key="screen" />
          </KeepAlive>
        </Transition>
      </div>
      <MShortNavigationBar v-if="!wide" v-model="current" :items="items" class="shrink-0" />
    </div>
  </MScheme>
</template>

<style scoped>
.cas-page-enter-active,
.cas-page-leave-active {
  transition: opacity 200ms ease, transform 300ms cubic-bezier(0.2, 0, 0, 1);
}
.cas-page-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.98);
}
.cas-page-leave-to {
  opacity: 0;
}
</style>

<style>
.cas-display {
  font-family: 'DM Serif Display', Georgia, serif;
  font-weight: 400;
}

/* Felt: the scheme's primary, deepened, with a soft spotlight from above. Dark in both themes, as felt is. */
.cas-felt {
  color: #fff;
  background:
    radial-gradient(120% 80% at 50% 0%, color-mix(in oklab, var(--color-primary) 70%, #000) 0%, transparent 70%),
    color-mix(in oklab, var(--color-primary) 38%, #06140f);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.06), inset 0 -40px 80px rgb(0 0 0 / 0.25);
}
.cas-score {
  border-radius: 9999px;
  background: rgb(0 0 0 / 0.3);
  padding: 0.25rem 0.75rem;
  font-size: var(--text-label-large);
  line-height: var(--text-label-large--line-height);
  font-variant-numeric: tabular-nums;
}
.cas-spot {
  display: grid;
  width: 5.5rem;
  height: 5.5rem;
  place-items: center;
  border-radius: 9999px;
  border: 2px dashed rgb(255 255 255 / 0.35);
  transition: transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1), border-color 200ms;
}
.cas-spot:not(:disabled):hover {
  border-color: var(--color-tertiary-container);
  transform: scale(1.05);
}
.cas-spot:not(:disabled):active {
  transform: scale(0.95);
}
.cas-spot:focus-visible {
  outline: 3px solid var(--color-tertiary-container);
  outline-offset: 3px;
}

/* Cards fly in from the shoe, up and to the right */
.cas-deal-enter-active {
  transition: transform 450ms cubic-bezier(0.2, 0, 0, 1), opacity 200ms ease;
}
.cas-deal-enter-from {
  opacity: 0;
  transform: translate(40vw, -30vh) rotate(25deg);
}
.cas-deal-leave-active {
  transition: opacity 200ms ease;
}
.cas-deal-leave-to {
  opacity: 0;
}

.cas-pop-enter-active {
  transition: transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 150ms ease;
}
.cas-pop-leave-active {
  transition: opacity 150ms ease;
}
.cas-pop-enter-from {
  opacity: 0;
  transform: scale(0.6);
}
.cas-pop-leave-to {
  opacity: 0;
}

.cas-dot-enter-active {
  transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 200ms;
}
.cas-dot-enter-from {
  opacity: 0;
  transform: scale(0.4);
}
.cas-dot-move {
  transition: transform 300ms cubic-bezier(0.2, 0, 0, 1);
}

.cas-game {
  border-radius: 2rem;
  padding: 1.25rem;
}
.cas-cabinet {
  background:
    radial-gradient(100% 60% at 50% 0%, var(--color-tertiary-container), transparent 70%),
    var(--color-surface-container);
}

/* Lobby tiles: the scene lifts and turns a little on hover, squashes when pressed */
.cas-tile {
  transition: transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms;
}
.cas-tile:hover {
  box-shadow: var(--shadow-elevation-2);
}
.cas-tile:active {
  transform: scale(0.98);
}
.cas-tile:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}
.cas-tile-art {
  transition: transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.cas-tile:hover .cas-tile-art {
  transform: translateY(-6px) rotate(-4deg) scale(1.05);
}
.cas-mini-wheel {
  background: repeating-conic-gradient(#c62828 0 10deg, #1d1b20 10deg 20deg);
  box-shadow: 0 0 0 6px #6d4c2a, 0 6px 16px rgb(0 0 0 / 0.3);
}
.cas-tile:hover .cas-mini-wheel {
  animation: cas-spin 2.4s cubic-bezier(0.2, 0, 0, 1);
}
@keyframes cas-spin {
  to {
    transform: rotate(1turn);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cas-tile:hover .cas-mini-wheel {
    animation: none;
  }
}
</style>
