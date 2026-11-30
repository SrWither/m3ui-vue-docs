<script setup lang="ts">
/*
 * Alarms: a card each, with the time in large display type (tap it to change it in MTimePickerModal), an
 * on/off MSwitch and, under the chevron, the repeat days (a connected MButtonGroup), a label, vibration and
 * Delete. Turning one on says when it will ring; deleting offers Undo (useUndo, through MScaffold's snackbar).
 */
import { computed, inject, ref } from 'vue'
import { MButton, MButtonGroup, MCard, MCollapse, MIconButton, MSwitch, MTextField, MTimePickerModal, useUndo } from '@m3ui-vue/m3ui-vue'
import type { Alarm } from '../data'
import { alarmText } from '../time'
import { inWords, untilAlarm, useClock } from '../useClock'
import { SNACKBAR, type Snackbar } from '../snackbar'

defineProps<{ h24: boolean; wide: boolean }>()
const { alarms, now, ring } = useClock()
const snackbar = inject(SNACKBAR) as Snackbar

const { run } = useUndo({
  notify: (label, undoLabel, duration) => snackbar(label, { actionLabel: undoLabel, duration }).then((r) => r === 'action'),
})

const sorted = computed(() => [...alarms.value].sort((a, b) => a.time.localeCompare(b.time)))
const expanded = ref<number | null>(null)
const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const LONG = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const dayOptions = DAYS.map((label, value) => ({ value, label }))

function repeatText(a: Alarm) {
  const d = [...a.days].sort()
  if (!d.length) return untilAlarm(a, now.value) < 86_400_000 && new Date(now.value + untilAlarm(a, now.value)).getDate() !== new Date(now.value).getDate() ? 'Tomorrow' : 'Today'
  if (d.length === 7) return 'Every day'
  if (d.join() === '1,2,3,4,5') return 'Weekdays'
  if (d.join() === '0,6') return 'Weekends'
  return d.map((i) => LONG[i]).join(', ')
}

function toggle(a: Alarm, on: boolean) {
  a.on = on
  if (on) snackbar(`Alarm set for ${inWords(untilAlarm(a))} from now`)
}
function setDays(a: Alarm, days: number[]) {
  a.days = days
  if (a.on) snackbar(`Alarm set for ${inWords(untilAlarm(a))} from now`)
}
function remove(a: Alarm) {
  const index = alarms.value.indexOf(a)
  expanded.value = null
  run({
    label: 'Alarm deleted',
    do: () => { alarms.value.splice(alarms.value.indexOf(a), 1) },
    undo: () => { alarms.value.splice(index, 0, a) },
  })
}

// Changing a time
const editing = ref<Alarm | null>(null)
const pickerTime = ref<string | null>(null)
const pickerOpen = ref(false)
function edit(a: Alarm) {
  editing.value = a
  pickerTime.value = a.time
  pickerOpen.value = true
}
function onPicked(time: string | null) {
  if (!time || !editing.value) return
  editing.value.time = time
  editing.value.on = true
  snackbar(`Alarm set for ${inWords(untilAlarm(editing.value))} from now`)
}
defineExpose({ edit })
</script>

<template>
  <div class="mx-auto grid w-full max-w-5xl gap-3 px-4 pt-2 pb-28" :class="wide ? 'sm:grid-cols-2' : ''">
    <TransitionGroup name="chime-list">
      <MCard
        v-for="a in sorted"
        :key="a.id"
        variant="filled"
        class="chime-alarm overflow-hidden px-5 pt-4 pb-2"
        :class="[a.on ? 'chime-alarm-on' : '', expanded === a.id ? 'rounded-[40px]!' : 'rounded-[28px]!']"
      >
        <div class="flex items-start gap-3">
          <div class="min-w-0 flex-1">
            <p class="truncate text-title-small" :class="a.on ? 'text-on-surface' : 'text-on-surface-variant'">{{ a.label || 'Alarm' }}</p>
            <button
              type="button"
              class="chime-display -ms-1 flex items-baseline gap-1.5 rounded-2xl px-1 text-start outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              :class="a.on ? 'text-on-surface' : 'text-on-surface-variant'"
              :aria-label="`Change time, ${a.time}`"
              @click="edit(a)"
            >
              <span class="text-[64px] leading-[1.05] font-medium tracking-tight tabular-nums">{{ alarmText(a.time, h24).time }}</span>
              <span class="text-headline-small">{{ alarmText(a.time, h24).period }}</span>
            </button>
          </div>
          <MSwitch :model-value="a.on" icon class="mt-6" :aria-label="`${a.label || 'Alarm'} on`" @update:model-value="(v) => toggle(a, v)" />
        </div>

        <div class="flex items-center gap-2">
          <p class="min-w-0 flex-1 truncate text-body-medium" :class="a.on ? 'text-primary' : 'text-on-surface-variant'">
            {{ repeatText(a) }}<template v-if="a.on"> · in {{ inWords(untilAlarm(a, now)) }}</template>
          </p>
          <MIconButton
            icon="expand_more"
            :label="expanded === a.id ? 'Less' : 'More'"
            class="transition-transform duration-300"
            :class="expanded === a.id && 'rotate-180'"
            @click="expanded = expanded === a.id ? null : a.id"
          />
        </div>

        <MCollapse :open="expanded === a.id">
          <div class="flex flex-col gap-4 pt-2 pb-3">
            <MButtonGroup
              :model-value="a.days"
              :options="dayOptions"
              variant="connected"
              size="sm"
              multi-select
              class="w-full"
              @update:model-value="(d) => setDays(a, d as number[])"
            />
            <MTextField v-model="a.label" label="Label" leading-icon="label" />
            <div class="flex items-center gap-3">
              <span class="material-symbols-outlined text-on-surface-variant" aria-hidden="true">vibration</span>
              <span class="flex-1 text-body-large text-on-surface">Vibrate</span>
              <MSwitch v-model="a.vibrate" aria-label="Vibrate" />
            </div>
            <div class="flex flex-wrap justify-between gap-2">
              <MButton variant="text" icon="notifications_active" @click="ring({ kind: 'alarm', title: a.label || 'Alarm', alarmId: a.id })">Preview</MButton>
              <MButton variant="tonal" icon="delete" class="text-error!" @click="remove(a)">Delete</MButton>
            </div>
          </div>
        </MCollapse>
      </MCard>
    </TransitionGroup>
    <p v-if="!alarms.length" class="col-span-full py-16 text-center text-title-medium text-on-surface-variant">No alarms. Add one with +</p>

    <MTimePickerModal
      v-model="pickerTime"
      v-model:show="pickerOpen"
      title="Alarm time"
      @update:model-value="onPicked"
    />
  </div>
</template>

