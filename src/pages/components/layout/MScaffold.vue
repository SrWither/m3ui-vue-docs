<script setup lang="ts">
import { ref } from 'vue'
import { MScaffold, MTopAppBar, MNavigationBar, MFab, MListItem, MSegmentedButton, MButton, MIconButton } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import SlotsTable from '@/components/SlotsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { SlotDef } from '@/components/SlotsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const props: PropDef[] = [
  { name: 'fabPosition', type: "'start' | 'center' | 'end' | 'end-overlay'", default: "'end'", description: 'Where the FAB sits: at the start, center or end, 16dp above the bottom bar, or end-overlay, over the bottom bar (16dp from the bottom)' },
]
const events: EventDef[] = [
  { name: 'snackbar', payload: "'action' | 'dismissed'", description: 'A snackbar closed, and how' },
]
const slots: SlotDef[] = [
  { name: '#topBar', scope: '{ scrollTarget }', description: 'The top app bar. Pass scrollTarget to MTopAppBar\'s scroll-target so its scroll-behavior follows the content' },
  { name: '#default', scope: '{ scrollTarget }', description: 'The content. It scrolls on its own between the bars' },
  { name: '#bottomBar', description: 'A navigation bar, bottom app bar or toolbar' },
  { name: '#fab', description: 'The floating action button' },
]
const types: TypeDef[] = [
  {
    name: 'Template ref',
    fields: [
      { name: 'showSnackbar(message, options?)', type: "(message: string, options?: ScaffoldSnackbarOptions) => Promise<'action' | 'dismissed'>", required: true, description: 'Shows a snackbar above the bottom bar, moving the FAB up (after any already showing), and resolves with how it closed' },
      { name: 'dismissSnackbar()', type: '() => void', required: true, description: 'Closes the snackbar on screen' },
    ],
  },
  {
    name: 'ScaffoldSnackbarOptions',
    fields: [
      { name: 'actionLabel', type: 'string', description: 'A text button; pressing it resolves with \'action\'' },
      { name: 'withDismissAction', type: 'boolean', description: 'A close (✕) button' },
      { name: 'duration', type: "'short' | 'long' | 'indefinite' | number", description: "4s, 10s, until closed, or ms. Defaults to short, or indefinite with an action (as in Compose)" },
    ],
  },
]

// Inbox demo
const tab = ref('inbox')
const fabPosition = ref<'start' | 'center' | 'end' | 'end-overlay'>('end')
const scaffold = ref<InstanceType<typeof MScaffold>>()
const lastResult = ref('')
const mails = ref(Array.from({ length: 24 }, (_, i) => ({ id: i, from: ['Ana Torres', 'Luis Gómez', 'Marta Ruiz', 'Sofía Lima'][i % 4]!, subject: ['Design review', 'Release notes', 'Dinner on Saturday?', 'Roadmap Q4'][i % 4]! })))
async function archive(id: number) {
  const index = mails.value.findIndex((m) => m.id === id)
  const [mail] = mails.value.splice(index, 1)
  const result = await scaffold.value!.showSnackbar('Conversation archived', { actionLabel: 'Undo', duration: 'short' })
  lastResult.value = result
  if (result === 'action' && mail) mails.value.splice(index, 0, mail)
}
const navItems = [
  { value: 'inbox', label: 'Inbox', icon: 'inbox' },
  { value: 'chat', label: 'Chat', icon: 'chat_bubble', badge: 3 },
  { value: 'meet', label: 'Meet', icon: 'videocam' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MScaffold</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Material 3's app frame, a port of Compose's <code>Scaffold</code>: a top app bar, the content scrolling
      between the bars, a bottom bar, a floating action button 16dp above it, and a snackbar host that shows
      snackbars one at a time just above the bottom bar, moving the FAB up out of their way (as Gmail does; Compose
      would stack the snackbar over the FAB instead), and tells you whether the user pressed their action. The scrolling
      element goes to the top bar slot, so an <code>MTopAppBar</code> can hide or change color as the content scrolls.
      It has no size of its own: give it one (<code>h-dvh</code> for a whole app). <code>MAppLayout</code> is the
      other app shell, with a navigation drawer; this one follows Compose's placement and snackbars.
    </p>

    <ComponentDemo
      title="Inbox"
      description="Scroll the list: the top bar hides and comes back (enter-always). Press the archive button on a row: the snackbar shows above the bottom bar and the FAB moves up out of its way; Undo brings the row back. Try the FAB positions."
      :code="`<MScaffold ref=&quot;scaffold&quot; class=&quot;h-dvh&quot;>
  <template #topBar=&quot;{ scrollTarget }&quot;>
    <MTopAppBar title=&quot;Inbox&quot; scroll-behavior=&quot;enter-always&quot; :scroll-target=&quot;scrollTarget&quot; />
  </template>

  <MListItem v-for=&quot;m in mails&quot; :key=&quot;m.id&quot; :title=&quot;m.from&quot; :subtitle=&quot;m.subject&quot;>
    <template #trailing>
      <MIconButton icon=&quot;archive&quot; label=&quot;Archive&quot; @click=&quot;archive(m)&quot; />
    </template>
  </MListItem>

  <template #bottomBar>
    <MNavigationBar v-model=&quot;tab&quot; :items=&quot;navItems&quot; />
  </template>
  <template #fab>
    <MFab icon=&quot;edit&quot; label=&quot;Compose&quot; />
  </template>
</MScaffold>`"
      :script="`const scaffold = ref()

async function archive(mail) {
  remove(mail)
  const result = await scaffold.value.showSnackbar('Conversation archived', { actionLabel: 'Undo' })
  if (result === 'action') restore(mail)
}`"
    >
      <div class="flex w-full flex-col items-center gap-4">
        <MSegmentedButton
          v-model="fabPosition"
          density="compact"
          :options="[{ value: 'start', label: 'Start' }, { value: 'center', label: 'Center' }, { value: 'end', label: 'End' }, { value: 'end-overlay', label: 'Overlay' }]"
        />
        <MScaffold ref="scaffold" :fab-position="fabPosition" class="h-[600px] w-full max-w-[400px] rounded-3xl border border-outline-variant">
          <template #topBar="{ scrollTarget }">
            <MTopAppBar title="Inbox" navigation-icon="menu" scroll-behavior="enter-always" :scroll-target="scrollTarget" />
          </template>
          <div class="pb-24">
            <MListItem v-for="m in mails" :key="m.id" :title="m.from" :subtitle="m.subject" :avatar-name="m.from">
              <template #trailing>
                <MIconButton icon="archive" label="Archive" @click="archive(m.id)" />
              </template>
            </MListItem>
          </div>
          <template #bottomBar>
            <MNavigationBar v-model="tab" :items="navItems" />
          </template>
          <template #fab>
            <MFab icon="edit" label="Compose" />
          </template>
        </MScaffold>
        <p class="text-body-small text-on-surface-variant">Last snackbar: {{ lastResult || '—' }}</p>
        <MButton variant="tonal" icon="notifications" @click="scaffold?.showSnackbar('Sync is paused', { withDismissAction: true, duration: 'long' })">A long one with a close button</MButton>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots</h3>
    <SlotsTable :slots="slots" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">API</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MScaffold" />
  </div>
</template>
