<script setup lang="ts">
/*
 * Clock example (Chime): Material 3 Expressive's classic showcase, built only with m3ui-vue. Phone first: an
 * MScaffold with a short navigation bar, a FAB per tab and snackbars; a navigation rail on wide screens.
 * - views/ClockView.vue      big analog dial, the time in display type, the world clock
 * - views/AlarmsView.vue     alarm cards: time picker, switch, repeat days, label, vibrate, delete with Undo
 * - views/TimerView.vue      scroll wheels and presets; a wavy progress ring while it counts down
 * - views/StopwatchView.vue  a turning, morphing shape; laps with the fastest and slowest marked
 * - components/RingingScreen.vue   full screen while something rings, a shape morphing to the chime
 * - useClock.ts              time, alarms, timer, stopwatch and ringing, shared across tabs
 * - chime.ts                 the ringing sound, played with the Web Audio API
 */
import { computed, onMounted, provide, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  MBottomSheet, MFab, MIconButton, MListItem, MNavigationRail, MScaffold, MShape, MShortNavigationBar,
  MTextField, MTimePickerModal, MTooltip, MTransition, useTheme, useWindowSizeClass,
} from '@m3ui-vue/m3ui-vue'
import type { NavRailItem, ShortNavBarItem } from '@m3ui-vue/m3ui-vue'
import { exampleSource } from '@/examples/registry'
import { cities } from './data'
import { relativeDay } from './time'
import { inWords, untilAlarm, useClock } from './useClock'
import { SNACKBAR } from './snackbar'
import ClockView from './views/ClockView.vue'
import AlarmsView from './views/AlarmsView.vue'
import TimerView from './views/TimerView.vue'
import StopwatchView from './views/StopwatchView.vue'
import RingingScreen from './components/RingingScreen.vue'

type Tab = 'alarms' | 'clock' | 'timer' | 'stopwatch'
const router = useRouter()
const { theme, cycle } = useTheme()
const themeIcon = computed(() => ({ light: 'light_mode', dark: 'dark_mode', system: 'brightness_auto' })[theme.value])
const { widthClass } = useWindowSizeClass()
const wide = computed(() => widthClass.value !== 'compact')

const clock = useClock()
const { now, alarms, cityIds, ringing } = clock

const tab = ref<Tab>((sessionStorage.getItem('chime-tab') as Tab) || 'clock')
watch(tab, (t) => sessionStorage.setItem('chime-tab', t))
const h24 = ref(localStorage.getItem('chime-24h') === '1')
watch(h24, (v) => localStorage.setItem('chime-24h', v ? '1' : '0'))

const items = computed<(ShortNavBarItem & NavRailItem)[]>(() => [
  { value: 'alarms', label: 'Alarms', icon: 'alarm', badgeDot: alarms.value.some((a) => a.on) || undefined },
  { value: 'clock', label: 'Clock', icon: 'schedule' },
  { value: 'timer', label: 'Timer', icon: 'hourglass_empty', badgeDot: clock.timer.value.state === 'running' || undefined },
  { value: 'stopwatch', label: 'Stopwatch', icon: 'timer', badgeDot: clock.stopwatch.value.running || undefined },
])
const current = computed({ get: () => tab.value, set: (v: string | number) => { tab.value = v as Tab } })
const titles: Record<Tab, string> = { alarms: 'Alarms', clock: 'Clock', timer: 'Timer', stopwatch: 'Stopwatch' }
const view = computed(() => ({ alarms: AlarmsView, clock: ClockView, timer: TimerView, stopwatch: StopwatchView })[tab.value])
const fab = computed(() => (tab.value === 'alarms' ? { icon: 'add', label: 'New alarm' } : tab.value === 'clock' ? { icon: 'language', label: 'Add city' } : null))

// ── Snackbars, for every view ──
const scaffold = ref<InstanceType<typeof MScaffold>>()
provide(SNACKBAR, (message, options) => scaffold.value?.showSnackbar(message, options) ?? Promise.resolve('dismissed'))

// ── New alarm ──
const newTime = ref<string | null>(null)
const pickerOpen = ref(false)
function newAlarm() {
  const d = new Date(Date.now() + 3_600_000)
  newTime.value = `${String(d.getHours()).padStart(2, '0')}:00`
  pickerOpen.value = true
}
function onNewTime(time: string | null) {
  if (!time) return
  const alarm = { id: Date.now(), time, label: '', days: [], on: true, vibrate: true }
  alarms.value.push(alarm)
  scaffold.value?.showSnackbar(`Alarm set for ${inWords(untilAlarm(alarm))} from now`)
}

// ── Add a city ──
const citySheet = ref(false)
const query = ref('')
const addable = computed(() => {
  const q = query.value.trim().toLowerCase()
  return cities.filter((c) => !cityIds.value.includes(c.id) && (!q || `${c.name} ${c.country}`.toLowerCase().includes(q)))
})
function addCity(id: string) {
  cityIds.value.push(id)
  citySheet.value = false
  query.value = ''
}
function removeCity(id: string) {
  const index = cityIds.value.indexOf(id)
  cityIds.value.splice(index, 1)
  const name = cities.find((c) => c.id === id)?.name
  scaffold.value?.showSnackbar(`${name} removed`, { actionLabel: 'Undo' }).then((r) => {
    if (r === 'action') cityIds.value.splice(index, 0, id)
  })
}
function onFab() {
  if (tab.value === 'alarms') newAlarm()
  else citySheet.value = true
}

// ── Ringing ──
function snooze() {
  const title = ringing.value?.title ?? 'Alarm'
  clock.stopRinging()
  setTimeout(() => clock.ring({ kind: 'alarm', title }), 10 * 60_000)
  scaffold.value?.showSnackbar('Snoozed for 10 minutes')
}
function oneMore() {
  clock.stopRinging()
  clock.setTimer(60_000)
  clock.startTimer()
  tab.value = 'timer'
}

// Roboto Flex, a variable sans with wide and heavy cuts, for the big numbers. Fonts are the app's business
const FONT_ID = 'chime-font'
onMounted(() => {
  if (document.getElementById(FONT_ID)) return
  const link = document.createElement('link')
  link.id = FONT_ID
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap'
  document.head.appendChild(link)
})
const openSource = () => window.open(exampleSource('clock'), '_blank', 'noopener')
</script>

<template>
  <div class="chime flex h-dvh bg-surface text-on-surface">
    <MNavigationRail v-if="wide" v-model="current" :items="items" alignment="center" class="shrink-0">
      <template #fab>
        <MFab v-if="fab" :icon="fab.icon" :aria-label="fab.label" color="tertiary" @click="onFab" />
      </template>
    </MNavigationRail>

    <MScaffold ref="scaffold" class="min-w-0 flex-1" fab-position="end">
      <template #topBar>
        <header class="flex h-20 shrink-0 items-center gap-1 px-4 sm:px-6">
          <span class="relative me-2 grid h-11 w-11 place-items-center text-on-tertiary-container">
            <MShape shape="Cookie12Sided" class="absolute inset-0 text-tertiary-container" />
            <span class="material-symbols-outlined relative text-[24px]" aria-hidden="true">schedule</span>
          </span>
          <h1 class="chime-display chime-title text-headline-large text-on-surface">{{ titles[tab] }}</h1>
          <span class="flex-1" />
          <MTooltip :text="h24 ? 'Use 12-hour time' : 'Use 24-hour time'" placement="bottom">
            <MIconButton :icon="h24 ? 'timer_10_select' : 'more_time'" :label="h24 ? 'Use 12-hour time' : 'Use 24-hour time'" @click="h24 = !h24" />
          </MTooltip>
          <MTooltip :text="`Theme: ${theme}`" placement="bottom"><MIconButton :icon="themeIcon" :label="`Theme: ${theme}`" @click="cycle" /></MTooltip>
          <MTooltip text="Back to the docs" placement="bottom"><MIconButton icon="menu_book" label="Back to the docs" @click="router.push('/examples')" /></MTooltip>
          <MTooltip text="View source on GitHub" placement="bottom"><MIconButton icon="code" label="View source on GitHub" @click="openSource" /></MTooltip>
        </header>
      </template>

      <MTransition type="fade-through">
        <component :is="view" :key="tab" :h24="h24" :wide="wide" @remove-city="removeCity" />
      </MTransition>

      <template v-if="!wide" #bottomBar>
        <MShortNavigationBar v-model="current" :items="items" />
      </template>
      <template v-if="fab && !wide" #fab>
        <MFab :icon="fab.icon" :label="fab.label" size="large" color="tertiary" @click="onFab" />
      </template>
    </MScaffold>

    <MTimePickerModal v-model="newTime" v-model:show="pickerOpen" title="New alarm" @update:model-value="onNewTime" />

    <MBottomSheet v-model="citySheet" title="Add a city">
      <div class="flex flex-col gap-2 px-4 pb-4">
        <MTextField v-model="query" label="Search cities" leading-icon="search" />
        <div class="max-h-[50vh] overflow-y-auto">
          <MListItem
            v-for="c in addable"
            :key="c.id"
            :title="c.name"
            :subtitle="`${c.country} · ${relativeDay(now, c.timeZone)}`"
            icon="location_city"
            clickable
            @click="addCity(c.id)"
          />
        </div>
      </div>
    </MBottomSheet>

    <RingingScreen v-if="ringing" :ringing="ringing" :now="now" :h24="h24" @stop="clock.stopRinging()" @snooze="snooze" @more="oneMore" />
  </div>
</template>

<style>
.chime-display {
  font-family: 'Roboto Flex', var(--font-sans);
  font-optical-sizing: auto;
}
.chime-title {
  font-variation-settings: 'wdth' 125, 'wght' 650;
}
/* The stopwatch's shape turns while it runs */
.chime-spin {
  animation: chime-spin 24s linear infinite;
  animation-play-state: paused;
}
.chime-spin-on {
  animation-play-state: running;
}
@keyframes chime-spin {
  to { transform: rotate(360deg); }
}
/* The ringing shape breathes */
.chime-ring-pulse {
  animation: chime-pulse 800ms cubic-bezier(0.34, 1.56, 0.64, 1) infinite alternate;
}
@keyframes chime-pulse {
  from { transform: scale(0.92); }
  to { transform: scale(1.04); }
}
.chime-ringing {
  animation: chime-ring-in 400ms cubic-bezier(0.05, 0.7, 0.1, 1);
}
@keyframes chime-ring-in {
  from { opacity: 0; transform: scale(1.06); }
}
/* An alarm that's on takes a stronger container, and expanding one rounds it further */
.chime-alarm {
  transition: border-radius 400ms cubic-bezier(0.34, 1.3, 0.64, 1), background-color 300ms ease;
}
.chime-alarm-on {
  background-color: var(--color-surface-container-high);
}
.chime-list-enter-active,
.chime-list-leave-active {
  transition: opacity 250ms ease, transform 400ms cubic-bezier(0.2, 0, 0, 1);
}
.chime-list-enter-from,
.chime-list-leave-to {
  opacity: 0;
  transform: scale(0.94);
}
.chime-swap-enter-active,
.chime-swap-leave-active {
  transition: opacity 200ms ease, transform 300ms cubic-bezier(0.2, 0, 0, 1);
}
.chime-swap-enter-from,
.chime-swap-leave-to {
  opacity: 0;
  transform: scale(0.96);
}
@media (prefers-reduced-motion: reduce) {
  .chime-spin,
  .chime-ring-pulse,
  .chime-ringing {
    animation: none;
  }
}
</style>
