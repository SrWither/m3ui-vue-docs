<script setup lang="ts">
/*
 * The timer. Idle: three MScrollField wheels (hours, minutes, seconds) and preset buttons. Running or paused:
 * the time left inside a large wavy MCircleProgressBar, a big play/pause MToggleButton whose shape morphs,
 * +1:00 and reset. The countdown itself lives in useClock, so it keeps going on other tabs.
 */
import { computed, ref, watch } from 'vue'
import { MButton, MButtonGroup, MCircleProgressBar, MIconButton, MScrollField, MToggleButton } from '@m3ui-vue/m3ui-vue'
import { presets } from '../data'
import { format, pad, useClock } from '../useClock'

defineProps<{ wide: boolean }>()
const { timer, timerLeft, setTimer, startTimer, pauseTimer, resetTimer, addMinute } = useClock()

// The wheels, kept in step with the timer's length while idle
const h = ref(0)
const m = ref(5)
const s = ref(0)
function fromTotal(ms: number) {
  const sec = Math.round(ms / 1000)
  h.value = Math.floor(sec / 3600)
  m.value = Math.floor((sec % 3600) / 60)
  s.value = sec % 60
}
fromTotal(timer.value.total)
watch([h, m, s], () => {
  if (timer.value.state === 'idle') setTimer((h.value * 3600 + m.value * 60 + s.value) * 1000)
})
const preset = computed({
  get: () => (presets.includes(Math.round(timer.value.total / 1000)) ? Math.round(timer.value.total / 1000) : null),
  set: (v: number | null) => { if (v) { fromTotal(v * 1000); setTimer(v * 1000) } },
})
const presetOptions = presets.map((p) => ({ value: p, label: p >= 60 ? `${p / 60} min` : `${p} s` }))

const active = computed(() => timer.value.state !== 'idle')
const running = computed({
  get: () => timer.value.state === 'running',
  set: (on: boolean) => (on ? startTimer() : pauseTimer()),
})
const progress = computed(() => (timer.value.total ? (timerLeft.value / timer.value.total) * 100 : 0))
const endsAt = computed(() =>
  new Date(Date.now() + timerLeft.value).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
)
const size = ref(Math.min(320, typeof window === 'undefined' ? 320 : window.innerWidth - 64))
</script>

<template>
  <div class="mx-auto flex w-full max-w-xl flex-col items-center gap-8 px-4 pt-4 pb-28">
    <Transition name="chime-swap" mode="out-in">
      <!-- Setting it -->
      <div v-if="!active" key="set" class="flex w-full flex-col items-center gap-8">
        <div class="flex items-center gap-1 rounded-[40px] bg-surface-container-high px-4 py-6 text-on-surface">
          <div class="flex flex-col items-center">
            <MScrollField v-model="h" :count="24" label="Hours" :height="200" :item-height="72" class="w-24" />
            <span class="text-label-large text-on-surface-variant">h</span>
          </div>
          <span class="chime-display pb-6 text-display-large text-on-surface-variant">:</span>
          <div class="flex flex-col items-center">
            <MScrollField v-model="m" :count="60" label="Minutes" :height="200" :item-height="72" class="w-24" />
            <span class="text-label-large text-on-surface-variant">min</span>
          </div>
          <span class="chime-display pb-6 text-display-large text-on-surface-variant">:</span>
          <div class="flex flex-col items-center">
            <MScrollField v-model="s" :count="60" label="Seconds" :height="200" :item-height="72" class="w-24" />
            <span class="text-label-large text-on-surface-variant">s</span>
          </div>
        </div>
        <MButtonGroup v-model="preset" :options="presetOptions" variant="connected" size="sm" class="max-w-full flex-wrap justify-center" />
        <MButton size="lg" icon="play_arrow" :disabled="!timer.total" class="min-w-48" @click="startTimer">Start</MButton>
      </div>

      <!-- Counting down -->
      <div v-else key="run" class="flex w-full flex-col items-center gap-10">
        <div class="relative grid place-items-center">
          <MCircleProgressBar :value="progress" variant="wavy" :size="size" :thickness="3.5" :color="running ? 'primary' : 'tertiary'">
            <div class="flex flex-col items-center">
              <span class="chime-display text-[72px] leading-none font-medium tracking-tight text-on-surface tabular-nums" :class="!running && 'animate-pulse'">{{ format(timerLeft) }}</span>
              <span class="mt-2 inline-flex items-center gap-1 text-title-medium text-on-surface-variant">
                <span class="material-symbols-outlined text-[20px]" aria-hidden="true">notifications</span>{{ running ? endsAt : 'Paused' }}
              </span>
            </div>
          </MCircleProgressBar>
        </div>
        <div class="flex items-center gap-4">
          <MIconButton icon="restart_alt" label="Reset" variant="tonal" :size="wide ? 'lg' : 'md'" @click="resetTimer" />
          <MToggleButton v-model:checked="running" :icon="running ? 'pause' : 'play_arrow'" :size="wide ? 'xl' : 'lg'" :aria-label="running ? 'Pause' : 'Resume'" />
          <MButton variant="tonal" :size="wide ? 'lg' : 'md'" @click="addMinute">+1:00</MButton>
        </div>
        <p class="text-body-medium text-on-surface-variant">{{ pad(Math.floor(timer.total / 3_600_000)) }}:{{ pad(Math.floor((timer.total % 3_600_000) / 60_000)) }}:{{ pad(Math.round((timer.total % 60_000) / 1000)) }} timer</p>
      </div>
    </Transition>
  </div>
</template>
