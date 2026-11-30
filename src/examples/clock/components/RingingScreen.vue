<script setup lang="ts">
/*
 * What takes the whole screen while an alarm or a timer rings: a huge MShape morphing from one expressive
 * shape to the next to the beat of the chime, the time, and big Snooze (or +1:00) and Stop buttons.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { MButton, MIcon, MShape } from '@m3ui-vue/m3ui-vue'
import type { ShapeName } from '@m3ui-vue/m3ui-vue'
import type { Ringing } from '../useClock'
import { clockText } from '../time'

const props = defineProps<{ ringing: Ringing; now: number; h24: boolean }>()
const emit = defineEmits<{ stop: []; snooze: []; more: [] }>()

const SHAPES: ShapeName[] = ['SoftBurst', 'Cookie12Sided', 'Flower', 'Sunny', 'Clover8Leaf', 'Cookie9Sided']
const step = ref(0)
let beat: ReturnType<typeof setInterval> | undefined
onMounted(() => { beat = setInterval(() => step.value++, 800) })
onBeforeUnmount(() => clearInterval(beat))
const shape = computed(() => SHAPES[step.value % SHAPES.length]!)
const time = computed(() => clockText(props.now, undefined, props.h24))
const isTimer = computed(() => props.ringing.kind === 'timer')
</script>

<template>
  <Teleport to="body">
    <div class="chime-ringing fixed inset-0 z-[400] flex flex-col items-center justify-between bg-primary-container px-6 py-12 text-on-primary-container" role="alertdialog" :aria-label="ringing.title">
      <div class="flex flex-col items-center gap-1 text-center">
        <p class="text-title-large">{{ isTimer ? "Time's up" : ringing.title }}</p>
        <p class="chime-display text-[96px] leading-none font-medium tracking-tight tabular-nums">
          {{ time.time }}<span class="ms-2 text-headline-medium">{{ time.period }}</span>
        </p>
        <p v-if="isTimer" class="text-title-medium opacity-80">{{ ringing.title }}</p>
      </div>

      <div class="chime-ring-pulse relative grid h-64 w-64 place-items-center">
        <MShape :shape="shape" :speed="0.8" class="absolute inset-0 text-primary" />
        <MIcon :name="isTimer ? 'hourglass_bottom' : 'alarm'" :size="88" filled class="relative text-on-primary" />
      </div>

      <div class="flex w-full max-w-sm gap-3">
        <MButton v-if="isTimer" variant="tonal" size="lg" class="flex-1" icon="add" @click="emit('more')">1:00</MButton>
        <MButton v-else variant="tonal" size="lg" class="flex-1" icon="snooze" @click="emit('snooze')">Snooze</MButton>
        <MButton size="lg" class="flex-1" icon="alarm_off" @click="emit('stop')">Stop</MButton>
      </div>
    </div>
  </Teleport>
</template>
