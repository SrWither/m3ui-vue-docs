<script setup lang="ts">
import { computed, ref } from 'vue'
import { MMenuBar, MChip, type MenuBarMenu } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const last = ref('')
const wrap = ref(true)
const zoom = ref('100%')
const menus = computed<MenuBarMenu[]>(() => [
  {
    label: 'File',
    items: [
      { label: 'New', icon: 'add', shortcut: 'Ctrl+N' },
      { label: 'Open…', icon: 'folder_open', shortcut: 'Ctrl+O' },
      { label: 'Open recent', icon: 'history', children: [{ label: 'notes.md' }, { label: 'todo.txt' }, { divider: true }, { label: 'Clear list' }] },
      { divider: true },
      { label: 'Save', icon: 'save', shortcut: 'Ctrl+S' },
      { label: 'Delete file', icon: 'delete', danger: true },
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
  {
    label: 'View',
    items: ['75%', '100%', '125%'].map((z) => ({ label: z, selected: zoom.value === z, onSelect: () => (zoom.value = z) })),
  },
  { label: 'Tools', disabled: true, items: [] },
  { label: 'Help', items: [{ label: 'About', icon: 'info' }] },
])

const basicCode = `<script setup lang="ts">
import { computed, ref } from 'vue'
import { MMenuBar, type MenuBarMenu } from '@m3ui-vue/m3ui-vue'

const wrap = ref(true)
const menus = computed<MenuBarMenu[]>(() => [
  {
    label: 'File',
    items: [
      { label: 'New', icon: 'add', shortcut: 'Ctrl+N' },
      { label: 'Open recent', icon: 'history', children: [{ label: 'notes.md' }, { label: 'todo.txt' }] },
      { divider: true },
      { label: 'Delete file', icon: 'delete', danger: true },
    ],
  },
  {
    label: 'Edit',
    items: [
      { label: 'Undo', icon: 'undo', shortcut: 'Ctrl+Z' },
      { label: 'Word wrap', checked: wrap.value, onSelect: () => (wrap.value = !wrap.value) },
    ],
  },
])
<\/script>

<template>
  <MMenuBar :menus="menus" @select="(item) => console.log(item.label)" />
</template>`

const props: PropDef[] = [
  { name: 'menus', type: 'MenuBarMenu[]', default: '[]', description: 'The menus, in order (see the types below)' },
  { name: 'height', type: 'number', default: '32', description: 'Height of the menu titles in px' },
  { name: 'label', type: 'string', description: "Accessible name of the bar (default: the locale's menuBarLabel, \"Menu bar\")" },
]
const events = [
  { name: 'select', payload: '[item: MenuBarItem, menu: number]', description: "A leaf item was chosen (after its own onSelect), with its menu's index" },
]
const types: TypeDef[] = [
  {
    name: 'MenuBarMenu',
    fields: [
      { name: 'label', type: 'string', required: true, description: 'Title shown in the bar' },
      { name: 'items', type: 'MenuBarItem[]', required: true, description: 'What the menu holds' },
      { name: 'disabled', type: 'boolean', description: 'Greys the title out and skips it with the arrow keys' },
    ],
  },
  {
    name: 'MenuBarItem',
    fields: [
      { name: 'label', type: 'string', description: 'Item text' },
      { name: 'icon', type: 'string', description: 'Leading Material Symbol' },
      { name: 'shortcut', type: 'string', description: 'Keyboard hint shown at the end (only a hint: bind the keys yourself)' },
      { name: 'children', type: 'MenuBarItem[]', description: 'Opens a submenu' },
      { name: 'divider', type: 'boolean', description: 'A divider instead of an item' },
      { name: 'checked', type: 'boolean', description: 'Check mark (a toggle)' },
      { name: 'selected', type: 'boolean', description: 'Selected look (one of a group)' },
      { name: 'disabled', type: 'boolean', description: 'Not selectable' },
      { name: 'danger', type: 'boolean', description: 'Error-colored (destructive actions)' },
      { name: 'onSelect', type: '() => void', description: 'Called when chosen, before the select event' },
      { name: 'id', type: 'string | number', description: 'Your own id, handy in the select handler' },
    ],
  },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MMenuBar</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A desktop-style menu bar (File, Edit, View…) built from MMenu: each title opens its menu, and while one is open,
      hovering another title or pressing ←/→ moves to it. Menus are data: items with icons, shortcut hints, checks,
      dividers and submenus. Keyboard: ←/→ between titles, ↓ or Enter to open, Esc to close and return to the title.
      It's what <RouterLink to="/integrations/electron/mtitlebar" class="text-primary underline">MTitleBar</RouterLink> renders
      for its <code>menus</code> prop.
    </p>

    <ComponentDemo title="Menu Bar" description="Open File, then slide over the other titles. Word wrap toggles, View picks one." :code="basicCode">
      <div class="flex w-full flex-col items-start gap-4">
        <div class="w-full rounded-xl bg-surface-container px-2 py-1">
          <MMenuBar :menus="menus" @select="(item) => (last = item.label ?? '')" />
        </div>
        <div class="flex flex-wrap gap-2">
          <MChip icon="touch_app">Last: {{ last || '—' }}</MChip>
          <MChip icon="wrap_text">Wrap: {{ wrap ? 'on' : 'off' }}</MChip>
          <MChip icon="zoom_in">Zoom: {{ zoom }}</MChip>
        </div>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Types</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MMenuBar" />
  </div>
</template>
