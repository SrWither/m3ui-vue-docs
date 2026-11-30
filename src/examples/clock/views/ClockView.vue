<script setup lang="ts">
/*
 * The clock: a big analog dial and the time in large display type, then a card per city of the world clock
 * (its own small dial, how far ahead or behind, the time). Long-press a city to remove it; add cities from
 * the FAB (the bottom sheet lives in ClockExample).
 */
import { computed } from 'vue'
import { MCard, MIconButton, MTooltip } from '@m3ui-vue/m3ui-vue'
import AnalogClock from '../components/AnalogClock.vue'
import { cityById } from '../data'
import { clockText, partsIn, relativeDay } from '../time'
import { inWords, useClock } from '../useClock'

const props = defineProps<{ h24: boolean; wide: boolean }>()
const emit = defineEmits<{ removeCity: [id: string] }>()
const { now, cityIds, nextAlarm } = useClock()

const local = computed(() => clockText(now.value, undefined, props.h24))
const seconds = computed(() => String(partsIn(now.value).second).padStart(2, '0'))
const date = computed(() => new Date(now.value).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))
const cities = computed(() => cityIds.value.map(cityById).filter((c) => !!c))
// Night there: a moon on its card instead of a sun
const isNight = (tz: string) => { const h = partsIn(now.value, tz).hour; return h < 6 || h >= 20 }
</script>

<template>
  <div class="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 pt-2 pb-28" :class="wide && 'lg:min-h-full lg:flex-row lg:items-center lg:gap-12 lg:pb-8'">
    <section class="flex flex-col items-center gap-6 lg:sticky lg:top-4 lg:flex-1">
      <AnalogClock :now="now" :size="wide ? 300 : 248" />
      <div class="flex flex-col items-center">
        <p class="chime-display flex items-baseline gap-2 text-on-surface">
          <span class="text-[88px] leading-none font-medium tracking-tight tabular-nums sm:text-[112px]">{{ local.time }}</span>
          <span class="text-headline-small text-primary tabular-nums">{{ local.period || seconds }}</span>
        </p>
        <p class="mt-1 text-title-medium text-on-surface-variant">{{ date }}</p>
        <p v-if="nextAlarm" class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1.5 text-label-large text-on-secondary-container">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">alarm</span>
          Next alarm in {{ inWords(nextAlarm.in) }}
        </p>
      </div>
    </section>

    <section class="flex flex-col gap-3 lg:flex-1">
      <h2 class="px-1 text-title-medium text-on-surface-variant">World clock</h2>
      <TransitionGroup name="chime-list" tag="div" class="flex flex-col gap-3">
        <MCard
          v-for="c in cities"
          :key="c!.id"
          variant="filled"
          class="chime-card flex items-center gap-4 rounded-3xl! p-4"
        >
          <AnalogClock :now="now" :time-zone="c!.timeZone" :size="56" :seconds="false" :shape="isNight(c!.timeZone) ? 'Circle' : 'Sunny'" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-title-large text-on-surface">{{ c!.name }}</p>
            <p class="truncate text-body-medium text-on-surface-variant">{{ relativeDay(now, c!.timeZone) }}</p>
          </div>
          <p class="chime-display shrink-0 text-display-small text-on-surface tabular-nums">
            {{ clockText(now, c!.timeZone, h24).time }}<span class="ms-1 text-title-small text-on-surface-variant">{{ clockText(now, c!.timeZone, h24).period }}</span>
          </p>
          <MTooltip text="Remove">
            <MIconButton icon="close" :label="`Remove ${c!.name}`" size="xs" class="-me-2" @click="emit('removeCity', c!.id)" />
          </MTooltip>
        </MCard>
      </TransitionGroup>
    </section>
  </div>
</template>
