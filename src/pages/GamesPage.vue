<script setup lang="ts">
import { MCard, MIcon } from '@m3ui-vue/m3ui-vue'
import { iconMap } from '@/nav/sections'

const components = [
  { name: 'MSpinWheel', description: 'A prize wheel that spins and stops on the slice you pass, or one picked by weight.' },
  { name: 'MRoulette', description: 'A European or American roulette wheel: the ball drops, bounces and lands on your number.' },
  { name: 'MRouletteTable', description: 'The betting layout: straight, split, corner, street, line and outside bets, with chips and payouts.' },
  { name: 'MSlotMachine', description: 'Reels of symbols that stop one after another on the result, with the winning line lit.' },
  { name: 'MDice', description: 'Six-sided dice in 3D that tumble and land on their values.' },
  { name: 'MCoinFlip', description: 'A coin tossed in 3D that lands heads or tails, with faces of your own.' },
  { name: 'MScratchCard', description: 'A scratch-off cover over any content, cleared by finger or mouse.' },
  { name: 'MPlayingCard', description: 'A French-suited playing card with real pip layouts, a flip to its back and selection.' },
  { name: 'MBetChip', description: 'A casino chip colored by denomination, single or stacked, selectable for a chip rack.' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">Games</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Wheels, roulette, slots, dice, coins, scratch cards, playing cards and chips for giveaways, gamification and
      casino-style apps. Each one animates to a result you give it (from your server, for anything with money on it)
      and only draws one itself, with crypto.getRandomValues, when you don't. Results are announced to screen readers
      in the app's language. Weights and payouts are yours to set; each page has a note on showing the odds and on keeping real-money results on the server. From the main entry point, with no dependencies.
    </p>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <router-link
        v-for="c in components"
        :key="c.name"
        :to="`/components/games/${c.name.toLowerCase()}`"
        class="no-underline"
      >
        <MCard clickable class="flex h-full flex-col gap-2 p-4">
          <div class="flex items-center gap-2">
            <MIcon :name="iconMap[c.name] ?? 'code'" :size="22" class="text-primary" />
            <span class="text-title-medium font-medium">{{ c.name }}</span>
          </div>
          <p class="text-body-small text-on-surface-variant">{{ c.description }}</p>
        </MCard>
      </router-link>
    </div>
  </div>
</template>
