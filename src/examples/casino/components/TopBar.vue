<script setup lang="ts">
/*
 * The gem-shaped logo, the play-chip balance (it counts up and down on its own), then theme,
 * docs and source links.
 */
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { MAnimatedNumber, MIcon, MIconButton, MShape, MTooltip, useTheme } from '@m3ui-vue/m3ui-vue'
import { exampleSource } from '@/examples/registry'
import { useCasino } from '../useCasino'

const router = useRouter()
const { theme, cycle } = useTheme()
const { balance, screen } = useCasino()
const themeIcon = computed(() => ({ light: 'light_mode', dark: 'dark_mode', system: 'brightness_auto' })[theme.value])
const openSource = () => window.open(exampleSource('casino'), '_blank', 'noopener')
</script>

<template>
  <header class="flex h-16 shrink-0 items-center gap-1 px-3 sm:px-5">
    <button type="button" class="flex items-center gap-2 rounded-full pe-2 outline-offset-2" aria-label="Fortuna lobby" @click="screen = 'lobby'">
      <span class="relative grid h-10 w-10 place-items-center text-on-tertiary-container">
        <MShape shape="Gem" class="absolute inset-0 text-tertiary-container" />
        <MIcon name="playing_cards" :size="22" filled class="relative" />
      </span>
      <span class="cas-display hidden text-headline-small text-on-surface sm:inline">Fortuna</span>
    </button>

    <span class="flex-1" />

    <div class="me-1 flex h-10 items-center gap-2 rounded-full bg-secondary-container ps-2 pe-4 text-on-secondary-container" aria-live="polite">
      <span class="grid h-7 w-7 place-items-center rounded-full bg-tertiary text-on-tertiary"><MIcon name="toll" :size="18" filled /></span>
      <span class="sr-only">Balance:</span>
      <MAnimatedNumber :value="balance" class="text-title-medium font-medium tabular-nums" />
    </div>

    <MTooltip :text="`Theme: ${theme}`" placement="bottom">
      <MIconButton :icon="themeIcon" :label="`Theme: ${theme}`" @click="cycle" />
    </MTooltip>
    <MTooltip text="Back to the docs" placement="bottom"><MIconButton icon="menu_book" label="Back to the docs" @click="router.push('/examples')" /></MTooltip>
    <MTooltip text="View source on GitHub" placement="bottom"><MIconButton icon="code" label="View source on GitHub" @click="openSource" /></MTooltip>
  </header>
</template>
