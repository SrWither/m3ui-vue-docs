<script setup lang="ts">
import { computed, ref } from 'vue'
import { MAvatar, MChip, MIcon, MIconButton, MSegmentedButton, type MenuBarMenu } from '@m3ui-vue/m3ui-vue'
import { MTitleBar } from '@m3ui-vue/electron'
import '@m3ui-vue/electron/styles'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import SlotsTable from '@/components/SlotsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { SlotDef } from '@/components/SlotsTable.vue'

const code = 'rounded bg-surface-container-high px-1.5 py-0.5 text-primary'

// ── Demo: icon and title ──
const color = ref('surface-container')
const colors = ['surface', 'surface-container', 'primary-container', 'tertiary-container'].map((value) => ({ value, label: value.replace('-container', '') }))
const align = ref<'start' | 'center'>('start')

// ── Demo: menus ──
const position = ref<'inline' | 'below'>('inline')
const visibility = ref<'visible' | 'compact' | 'toggle' | 'hidden'>('visible')
const wrap = ref(true)
const last = ref('')
const menus = computed<MenuBarMenu[]>(() => [
  {
    label: 'File',
    items: [
      { label: 'New', icon: 'add', shortcut: 'Ctrl+N' },
      { label: 'Open recent', icon: 'history', children: [{ label: 'notes.md' }, { label: 'todo.txt' }] },
      { divider: true },
      { label: 'Quit', icon: 'logout', danger: true },
    ],
  },
  {
    label: 'Edit',
    items: [
      { label: 'Undo', icon: 'undo', shortcut: 'Ctrl+Z' },
      { label: 'Redo', icon: 'redo', shortcut: 'Ctrl+Shift+Z', disabled: true },
      { divider: true },
      { label: 'Word wrap', checked: wrap.value, onSelect: () => (wrap.value = !wrap.value) },
    ],
  },
  { label: 'Help', items: [{ label: 'About', icon: 'info' }] },
])

const basicCode = `<script setup lang="ts">
import { MTitleBar } from '@m3ui-vue/electron'
import icon from './assets/icon.png' // or a Material Symbol: icon="edit_note"
<\/script>

<template>
  <div class="flex h-full flex-col bg-surface">
    <MTitleBar title="Notes" :icon="icon" color="surface-container" title-align="start" />
    <main class="min-h-0 flex-1 overflow-auto">…</main>
  </div>
</template>`

const menusCode = `<script setup lang="ts">
import { computed, ref } from 'vue'
import { MTitleBar, useElectronWindow } from '@m3ui-vue/electron'
import type { MenuBarMenu } from '@m3ui-vue/m3ui-vue'

const win = useElectronWindow()
const wrap = ref(true)

// computed, so checks and selections follow your state
const menus = computed<MenuBarMenu[]>(() => [
  {
    label: 'File',
    items: [
      { label: 'New', icon: 'add', shortcut: 'Ctrl+N', onSelect: newFile },
      { label: 'Open recent', icon: 'history', children: [{ label: 'notes.md' }, { label: 'todo.txt' }] },
      { divider: true },
      { label: 'Quit', icon: 'logout', danger: true, onSelect: () => win.close() },
    ],
  },
  {
    label: 'Edit',
    items: [{ label: 'Word wrap', checked: wrap.value, onSelect: () => (wrap.value = !wrap.value) }],
  },
])
<\/script>

<template>
  <!-- each item's onSelect runs; @menu-select gets every chosen item too, with its menu's index -->
  <MTitleBar
    title="Notes"
    icon="edit_note"
    :menus="menus"
    menus-position="inline"
    menus-visibility="visible"
    @menu-select="(item, menu) => console.log(item.label, menu)"
  />
</template>`

const slotsCode = `<MTitleBar title="Inbox" title-align="center" icon="mail">
  <template #start>
    <MIconButton icon="arrow_back" size="xs" label="Back" @click="router.back()" />
  </template>
  <template #end>
    <MIconButton icon="search" size="xs" label="Search" />
    <MAvatar size="xs" name="Ada Lovelace" />
  </template>
</MTitleBar>`

const controlsCode = `<!-- main: m3WindowOptions({ controls: 'custom' }) — a frameless window, the bar draws the buttons -->
<MTitleBar title="Player" :buttons="['minimize', 'close']" side="end" look="m3" />

<!-- or draw them yourself, still wired to the window -->
<MTitleBar title="Player">
  <template #controls="{ minimize, toggleMaximize, close, maximized }">
    <MIconButton icon="remove" size="xs" label="Minimize" @click="minimize" />
    <MIconButton :icon="maximized ? 'close_fullscreen' : 'open_in_full'" size="xs" label="Maximize" @click="toggleMaximize" />
    <MIconButton icon="close" size="xs" label="Close" @click="close" />
  </template>
</MTitleBar>`

const props: PropDef[] = [
  { name: 'title', type: 'string', description: 'The window title (or the default slot)' },
  { name: 'icon', type: 'string', description: "App icon: an image (a path, an import, a URL or data: URL, shown at 20px) or a Material Symbol name ('edit_note')" },
  { name: 'menus', type: 'MenuBarMenu[]', description: 'Menus (File, Edit…), rendered by MMenuBar: icons, shortcut hints, checks, dividers, submenus' },
  { name: 'menusPosition', type: "'inline' | 'below'", default: "'inline'", description: "inline: in the bar, after the icon. below: a row of their own under the bar, the classic desktop layout (that row doesn't drag the window)" },
  { name: 'menusVisibility', type: "'visible' | 'compact' | 'toggle' | 'hidden'", default: "'visible'", description: "As VS Code's menu bar visibility. compact: one ☰ button in the bar holding every menu. toggle: hidden until Alt is pressed and released alone; hidden again after a pick, Esc or a click elsewhere. hidden: no menus (offer another way to reach their actions)" },
  { name: 'color', type: 'string', default: "'surface'", description: "Bar color: an M3 role ('surface-container', 'primary-container') or any CSS color. The native buttons take it too" },
  { name: 'titleAlign', type: "'start' | 'center'", default: "'start'", description: 'center: centered on the whole window, whatever the menus and buttons take' },
  { name: 'syncNativeTheme', type: 'boolean', default: 'true', description: "Keep Electron's nativeTheme (dialogs, context menus, scrollbars, macOS's frame) on the app's useTheme() choice" },
  { name: 'buttons', type: "('minimize' | 'maximize' | 'close')[]", default: 'all three', description: 'custom controls only: which buttons (a dialog-like window may want only close)' },
  { name: 'side', type: "'auto' | 'start' | 'end'", default: "'auto'", description: 'custom controls only: which side; auto is the start on macOS, the end elsewhere' },
  { name: 'look', type: "'auto' | 'm3' | 'traffic-lights'", default: "'auto'", description: 'custom controls only: M3 icon buttons or macOS-style traffic lights; auto picks by platform' },
]
const events = [
  { name: 'menu-select', payload: '[item: MenuBarItem, menu: number]', description: "A menu item was chosen (after its own onSelect), with the index of its menu in menus (also from the compact button)" },
]
const slots: SlotDef[] = [
  { name: 'default', description: 'The title, instead of the title prop' },
  { name: 'icon', description: 'Replaces the app icon' },
  { name: 'start', description: 'After the icon and the menus: a back button, a breadcrumb…' },
  { name: 'end', description: "Before the window's buttons: search, account, a theme toggle…" },
  { name: 'controls', scope: '{ minimize, toggleMaximize, close, maximized, focused }', description: 'custom controls only: your own window buttons' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MTitleBar</h1>
    <p class="mb-4 text-body-large text-on-surface-variant">
      The window's title bar for an Electron app, in M3: it drags the window, maximizes on double-click and holds your
      icon, menus, title and content next to the window's buttons. With native controls the system draws those
      buttons and the bar recolors them on every theme and palette change; with custom controls it draws M3 buttons or
      traffic lights itself (the mode is chosen in the main process, see
      <RouterLink to="/integrations/electron" class="text-primary underline">Setup</RouterLink>).
    </p>
    <p class="mb-8 text-body-medium text-on-surface-variant">
      Outside Electron it renders as a plain bar without window buttons, which is what the demos below show: the same
      app also runs in a browser. Buttons, links and inputs inside it stay clickable; add
      <code :class="code">data-no-drag</code> to anything else that should be.
    </p>

    <ComponentDemo title="Icon, Title and Color" description="An image or a Material Symbol as the icon; the bar takes any M3 role or CSS color." :code="basicCode">
      <div class="flex w-full flex-col gap-4">
        <div class="overflow-hidden rounded-xl border border-outline-variant">
          <MTitleBar title="Notes" icon="/favicon-48.png" :color="color" :title-align="align" />
          <div class="h-20 bg-surface" />
        </div>
        <div class="flex flex-wrap gap-3">
          <MSegmentedButton v-model="color" :options="colors" />
          <MSegmentedButton v-model="align" :options="[{ value: 'start', label: 'Start' }, { value: 'center', label: 'Center' }]" />
        </div>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Menus"
      description="Menus are data. In the bar or in a row below it; visible, compact (one ☰ button), on Alt (try it: press and release Alt with Alt selected) or hidden."
      :code="menusCode"
    >
      <div class="flex w-full flex-col gap-4">
        <div class="overflow-hidden rounded-xl border border-outline-variant">
          <MTitleBar
            title="Notes"
            icon="edit_note"
            color="surface-container"
            :menus="menus"
            :menus-position="position"
            :menus-visibility="visibility"
            @menu-select="(item) => (last = item.label ?? '')"
          />
          <div class="h-24 bg-surface" />
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <MSegmentedButton v-model="position" :options="[{ value: 'inline', label: 'In the bar' }, { value: 'below', label: 'Below' }]" />
          <MSegmentedButton
            v-model="visibility"
            :options="[{ value: 'visible', label: 'Visible' }, { value: 'compact', label: 'Compact' }, { value: 'toggle', label: 'Alt' }, { value: 'hidden', label: 'Hidden' }]"
          />
          <MChip icon="touch_app">Last: {{ last || '—' }}</MChip>
        </div>
      </div>
    </ComponentDemo>

    <p class="mb-8 text-body-medium text-on-surface-variant">
      Shortcut texts are only hints: bind the keys yourself (a <code :class="code">keydown</code> listener, or
      Electron's <code :class="code">Menu</code> accelerators). Each menu and item is documented on
      <RouterLink to="/components/navigation/mmenubar" class="text-primary underline">MMenuBar</RouterLink>.
    </p>

    <ComponentDemo title="Your Own Content" description="#start goes after the icon and menus, #end before the window buttons. The centered title stays centered on the window." :code="slotsCode">
      <div class="w-full overflow-hidden rounded-xl border border-outline-variant">
        <MTitleBar title="Inbox" title-align="center" icon="mail" color="surface-container">
          <template #start>
            <MIconButton icon="arrow_back" size="xs" label="Back" />
          </template>
          <template #end>
            <MIconButton icon="search" size="xs" label="Search" />
            <MAvatar size="xs" name="Ada Lovelace" />
          </template>
        </MTitleBar>
        <div class="h-16 bg-surface" />
      </div>
    </ComponentDemo>

    <ComponentDemo title="Custom Controls" description="Only in a frameless window (controls: 'custom'): which buttons, which side, M3 or traffic lights, or your own." :code="controlsCode">
      <div class="flex w-full items-start gap-3 rounded-xl bg-surface-container p-4">
        <MIcon name="desktop_windows" :size="22" class="mt-0.5 shrink-0 text-primary" />
        <p class="text-body-medium">
          Window buttons appear only inside Electron. Run the playground with
          <code :class="code">pnpm dev:custom</code> from
          <a href="https://github.com/m3ui-vue/m3ui-vue-electron" class="text-primary underline">m3ui-vue-electron</a>
          to try every option.
        </p>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots</h3>
    <SlotsTable :slots="slots" />

    <ComponentPager current="MTitleBar" />
  </div>
</template>
