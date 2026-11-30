<script setup lang="ts">
import { ref } from 'vue'
import { MAvatarGroup, MCard } from '@m3ui-vue/m3ui-vue'
import type { AvatarGroupItem } from '@m3ui-vue/m3ui-vue'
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
  { name: 'items', type: 'AvatarGroupItem[]', description: 'The people, the one in front first' },
  { name: 'max', type: 'number', default: '4', description: 'Most avatars shown; when there are more, the last place becomes "+N"' },
  { name: 'size', type: 'number', default: '40', description: 'Avatar diameter in px' },
  { name: 'spread', type: 'boolean', default: 'true', description: 'Spread the stack out on hover and keyboard focus' },
  { name: 'ringColor', type: 'string', default: 'var(--color-surface)', description: 'The ring between overlapping avatars: the color of what they sit on' },
]
const events: EventDef[] = [
  { name: 'more', payload: 'AvatarGroupItem[]', description: 'The "+N" was pressed, with the people it stands for' },
]
const slots: SlotDef[] = [
  { name: '#avatar', scope: '{ item, size }', description: 'Draws one avatar instead of the photo or initials' },
]
const types: TypeDef[] = [
  {
    name: 'AvatarGroupItem',
    fields: [
      { name: 'name', type: 'string', required: true, description: 'Tooltip, initials and alt text' },
      { name: 'src', type: 'string', description: 'Photo URL' },
      { name: 'status', type: "'online' | 'away' | 'busy' | 'offline'", description: 'Presence dot' },
      { name: 'color', type: "'primary' | 'secondary' | 'tertiary'", description: 'Container color of the initials (picked from the name by default)' },
    ],
  },
]

const team: AvatarGroupItem[] = [
  { name: 'Ana Torres', status: 'online' },
  { name: 'Luis Gómez', status: 'online' },
  { name: 'Marta Ruiz', status: 'away' },
  { name: 'Sofía Lima', status: 'busy' },
  { name: 'Pablo Díaz' },
  { name: 'Eva Flores' },
  { name: 'Carlos Vega' },
]
const shownMore = ref('')
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MAvatarGroup</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A stack of overlapping avatars for the people on something: a document's editors, a chat's members, who's
      here now. Each can carry a presence dot, the rest fold into "+N", and hovering or tabbing into the stack
      spreads it out; every avatar names its person in a tooltip.
    </p>

    <ComponentDemo
      title="Sizes and overflow"
      description="Hover a stack to spread it. Press +N to see who it stands for."
      :code="`<MAvatarGroup :items=&quot;team&quot; />
<MAvatarGroup :items=&quot;team&quot; :max=&quot;3&quot; :size=&quot;32&quot; />
<MAvatarGroup :items=&quot;team&quot; :max=&quot;6&quot; :size=&quot;56&quot; @more=&quot;show&quot; />`"
    >
      <div class="flex flex-col items-start gap-6">
        <MAvatarGroup :items="team" @more="(rest) => (shownMore = rest.map((r) => r.name).join(', '))" />
        <MAvatarGroup :items="team" :max="3" :size="32" @more="(rest) => (shownMore = rest.map((r) => r.name).join(', '))" />
        <MAvatarGroup :items="team" :max="6" :size="56" @more="(rest) => (shownMore = rest.map((r) => r.name).join(', '))" />
        <p class="text-body-small text-on-surface-variant">{{ shownMore ? `And: ${shownMore}` : 'Press a +N' }}</p>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="On a colored surface"
      description="Set ring-color to the surface behind the stack so the rings cut cleanly."
      :code="`<MCard variant=&quot;filled&quot;>
  <MAvatarGroup :items=&quot;team&quot; ring-color=&quot;var(--color-surface-container-highest)&quot; />
</MCard>`"
    >
      <MCard variant="filled" class="flex items-center gap-4 p-4">
        <div class="flex-1">
          <p class="text-title-medium">Q4 roadmap</p>
          <p class="text-body-small text-on-surface-variant">Edited 5 minutes ago</p>
        </div>
        <MAvatarGroup :items="team" :max="4" :size="32" ring-color="var(--color-surface-container-highest)" />
      </MCard>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots</h3>
    <SlotsTable :slots="slots" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Types</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MAvatarGroup" />
  </div>
</template>
