<script setup lang="ts">
import { ref } from 'vue'
import { MReactions, MChatBubble } from '@m3ui-vue/m3ui-vue'
import type { Reaction } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const props: PropDef[] = [
  { name: 'modelValue', type: 'Reaction[]', default: '[]', description: 'The reactions (v-model). With v-model it counts for you' },
  { name: 'addable', type: 'boolean', default: 'true', description: 'A button opening the quick reactions and the emoji picker' },
  { name: 'quick', type: 'string[]', default: "['👍', '❤️', '😂', '😮', '😢', '🙏']", description: 'One-tap reactions at the top of the picker' },
  { name: 'readonly', type: 'boolean', default: 'false', description: 'Only show the counts' },
  { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'small chips (24px) fit chat bubbles; medium are 32px' },
]
const events: EventDef[] = [
  { name: 'update:modelValue', payload: 'Reaction[]', description: 'The reactions after one was toggled' },
  { name: 'react', payload: '(emoji: string, reacted: boolean)', description: 'An emoji was toggled: send it to your server' },
]
const types: TypeDef[] = [
  {
    name: 'Reaction',
    fields: [
      { name: 'emoji', type: 'string', required: true, description: 'The emoji' },
      { name: 'count', type: 'number', required: true, description: 'How many reacted with it' },
      { name: 'reacted', type: 'boolean', description: 'The current user is one of them (the chip is filled)' },
      { name: 'label', type: 'string', description: 'Who reacted, in the chip\'s tooltip' },
    ],
  },
]

const post = ref<Reaction[]>([
  { emoji: '🎉', count: 12, label: 'Ana, Luis and 10 more' },
  { emoji: '❤️', count: 5, reacted: true, label: 'You, Marta and 3 more' },
  { emoji: '👀', count: 2 },
])
const message = ref<Reaction[]>([{ emoji: '😂', count: 2 }])
const lastReact = ref('')
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MReactions</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Emoji reactions under a post, a comment or a message: a chip per emoji with its count, filled while you're
      one of the people who reacted, and a button with quick reactions plus the full emoji picker. Pressing a chip
      or picking an emoji toggles your reaction. (For reactions that float up over a video call, see
      <code>useReactions</code>.)
    </p>

    <ComponentDemo
      title="On a post"
      description="Press a chip to add or take back your reaction; the add button opens the picker."
      :code="`<MReactions v-model=&quot;reactions&quot; @react=&quot;(emoji, on) => api.react(postId, emoji, on)&quot; />`"
    >
      <div class="flex w-full max-w-md flex-col gap-3">
        <p class="text-body-large">We shipped 1.10 🚀 Thanks everyone for the feedback!</p>
        <MReactions v-model="post" @react="(e, on) => (lastReact = `${on ? 'Reacted' : 'Took back'} ${e}`)" />
        <p class="text-body-small text-on-surface-variant">{{ lastReact || 'react event: —' }}</p>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="In a chat"
      description="size=&quot;small&quot; for chat bubbles."
      :code="`<MChatBubble ... />
<MReactions v-model=&quot;reactions&quot; size=&quot;small&quot; />`"
    >
      <div class="flex w-full max-w-sm flex-col items-start gap-1">
        <MChatBubble text="Did you see the new release? The wavy progress is so smooth" />
        <MReactions v-model="message" size="small" class="ms-2" />
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Types</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MReactions" />
  </div>
</template>
