<script setup lang="ts">
/*
 * A Pixel-style analog clock: the dial is an MShape (a 12-sided cookie by default), the hands are thick
 * rounded bars in the primary and secondary roles, and the seconds are a tertiary dot orbiting the edge.
 * It reads the time in any IANA time zone; the seconds sweep smoothly with the frame loop's `now`.
 */
import { computed } from 'vue'
import { MShape } from '@m3ui-vue/m3ui-vue'
import type { ShapeName } from '@m3ui-vue/m3ui-vue'
import { partsIn } from '../time'

const props = withDefaults(defineProps<{
  now: number
  timeZone?: string
  size?: number
  shape?: ShapeName
  /** Show the seconds dot */
  seconds?: boolean
}>(), { size: 240, shape: 'Cookie12Sided', seconds: true })

const angles = computed(() => {
  const p = partsIn(props.now, props.timeZone)
  const sec = p.second + (props.now % 1000) / 1000
  return {
    hour: ((p.hour % 12) + p.minute / 60) * 30,
    minute: (p.minute + sec / 60) * 6,
    second: sec * 6,
  }
})
const s = computed(() => props.size)
</script>

<template>
  <div class="relative shrink-0" :style="{ width: `${s}px`, height: `${s}px` }" role="img" :aria-label="`${partsIn(now, timeZone).hour}:${String(partsIn(now, timeZone).minute).padStart(2, '0')}`">
    <MShape :shape="shape" class="absolute inset-0 text-primary-container" />
    <!-- Hour marks: a dot at 12, 3, 6 and 9 -->
    <span
      v-for="i in 4"
      :key="i"
      class="absolute rounded-full bg-on-primary-container/40"
      :style="{
        width: `${s * 0.035}px`, height: `${s * 0.035}px`,
        left: `${s / 2 + Math.sin((i * Math.PI) / 2) * s * 0.36 - s * 0.0175}px`,
        top: `${s / 2 - Math.cos((i * Math.PI) / 2) * s * 0.36 - s * 0.0175}px`,
      }"
    />
    <!-- Hour hand -->
    <span
      class="absolute rounded-full bg-primary"
      :style="{ width: `${s * 0.07}px`, height: `${s * 0.27}px`, left: `${s / 2 - s * 0.035}px`, bottom: `${s / 2 - s * 0.035}px`, transformOrigin: `50% calc(100% - ${s * 0.035}px)`, transform: `rotate(${angles.hour}deg)` }"
    />
    <!-- Minute hand -->
    <span
      class="absolute rounded-full bg-secondary"
      :style="{ width: `${s * 0.045}px`, height: `${s * 0.38}px`, left: `${s / 2 - s * 0.0225}px`, bottom: `${s / 2 - s * 0.0225}px`, transformOrigin: `50% calc(100% - ${s * 0.0225}px)`, transform: `rotate(${angles.minute}deg)` }"
    />
    <span class="absolute rounded-full bg-on-primary-container" :style="{ width: `${s * 0.05}px`, height: `${s * 0.05}px`, left: `${s * 0.475}px`, top: `${s * 0.475}px` }" />
    <!-- Seconds: a dot orbiting near the edge -->
    <span
      v-if="seconds"
      class="absolute inset-0"
      :style="{ transform: `rotate(${angles.second}deg)` }"
    >
      <span class="absolute rounded-full bg-tertiary" :style="{ width: `${s * 0.06}px`, height: `${s * 0.06}px`, left: `${s * 0.47}px`, top: `${s * 0.06}px` }" />
    </span>
  </div>
</template>
