<script setup lang="ts">
/*
 * The stopwatch: the elapsed time on a big MShape that turns slowly while it runs and morphs into a circle
 * when paused; a play/pause MToggleButton between Reset and Lap; and the laps, the fastest and the slowest
 * marked.
 */
import { computed } from 'vue'
import { MIconButton, MShape, MToggleButton } from '@m3ui-vue/m3ui-vue'
import { pad, useClock } from '../useClock'

defineProps<{ wide: boolean }>()
const { stopwatch, elapsed, toggleStopwatch, lap, resetStopwatch } = useClock()

const running = computed({ get: () => stopwatch.value.running, set: () => toggleStopwatch() })
const parts = computed(() => {
  const ms = elapsed.value
  const h = Math.floor(ms / 3_600_000)
  const m = Math.floor((ms % 3_600_000) / 60_000)
  const s = Math.floor((ms % 60_000) / 1000)
  return { main: h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`, cs: pad(Math.floor((ms % 1000) / 10)) }
})
const fmt = (ms: number) => {
  const m = Math.floor(ms / 60_000)
  return `${m}:${pad(Math.floor((ms % 60_000) / 1000))}.${pad(Math.floor((ms % 1000) / 10))}`
}
// Laps newest first: each one's own time is its total minus the previous total
const laps = computed(() => {
  const totals = stopwatch.value.laps
  const rows = totals.map((total, i) => ({ n: totals.length - i, total, split: total - (totals[i + 1] ?? 0) }))
  if (rows.length < 2) return rows.map((r) => ({ ...r, mark: '' }))
  const fastest = Math.min(...rows.map((r) => r.split))
  const slowest = Math.max(...rows.map((r) => r.split))
  return rows.map((r) => ({ ...r, mark: r.split === fastest ? 'fastest' : r.split === slowest ? 'slowest' : '' }))
})
const started = computed(() => elapsed.value > 0)
</script>

<template>
  <div class="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-4 pt-4 pb-28" :class="wide && 'lg:min-h-full lg:flex-row lg:items-center lg:justify-center lg:gap-16 lg:pb-8'">
    <div class="flex flex-col items-center gap-10">
      <div class="relative grid h-[300px] w-[300px] place-items-center sm:h-[340px] sm:w-[340px]">
        <div class="chime-spin absolute inset-0" :class="running && 'chime-spin-on'">
          <MShape :shape="running ? 'Cookie9Sided' : 'Circle'" class="absolute inset-0" :class="running ? 'text-primary-container' : 'text-surface-container-highest'" />
        </div>
        <p class="chime-display relative flex items-baseline text-on-surface tabular-nums" :class="running && 'text-on-primary-container'">
          <span class="text-[76px] leading-none font-medium tracking-tight">{{ parts.main }}</span>
          <span class="ms-1 text-display-small text-primary">.{{ parts.cs }}</span>
        </p>
      </div>
      <div class="flex items-center gap-5">
        <MIconButton icon="restart_alt" label="Reset" variant="tonal" :size="wide ? 'lg' : 'md'" :disabled="!started || running" @click="resetStopwatch" />
        <MToggleButton v-model:checked="running" :icon="running ? 'pause' : 'play_arrow'" :size="wide ? 'xl' : 'lg'" :aria-label="running ? 'Pause' : 'Start'" />
        <MIconButton icon="flag" label="Lap" variant="tonal" :size="wide ? 'lg' : 'md'" :disabled="!running" @click="lap" />
      </div>
    </div>

    <ol v-if="laps.length" class="flex w-full max-w-md flex-col gap-1.5" aria-label="Laps">
      <TransitionGroup name="chime-list">
        <li
          v-for="l in laps"
          :key="l.n"
          class="flex items-center gap-4 rounded-2xl px-4 py-3"
          :class="l.mark === 'fastest' ? 'bg-tertiary-container text-on-tertiary-container' : l.mark === 'slowest' ? 'bg-error-container text-on-error-container' : 'bg-surface-container text-on-surface'"
        >
          <span class="w-14 text-title-medium">Lap {{ l.n }}</span>
          <span class="flex-1 text-label-medium uppercase opacity-80">{{ l.mark }}</span>
          <span class="chime-display text-title-large tabular-nums">{{ fmt(l.split) }}</span>
          <span class="w-24 text-end text-body-medium tabular-nums opacity-70">{{ fmt(l.total) }}</span>
        </li>
      </TransitionGroup>
    </ol>
  </div>
</template>
