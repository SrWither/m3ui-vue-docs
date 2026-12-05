<script setup lang="ts">
import { ref } from 'vue'
import { MScratchCard, MButton, MIcon, useConfetti } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'

const card = ref<InstanceType<typeof MScratchCard>>()
const progress = ref(0)
const { fire } = useConfetti()

const code = `<script setup lang="ts">
const card = ref<InstanceType<typeof MScratchCard>>()
const { fire } = useConfetti()
<\/script>

<template>
  <MScratchCard ref="card" class="h-44 w-72" cover-color="secondary" @revealed="fire()">
    <div class="flex h-full flex-col items-center justify-center bg-tertiary-container">
      <span class="text-display-small">20% OFF</span>
      <code>SPRING-20</code>
    </div>
  </MScratchCard>
  <MButton @click="card.reset()">New card</MButton>
</template>`

const props: PropDef[] = [
  { name: 'coverColor', type: 'string', default: "'surface-container-highest'", description: "Cover color: an M3 role ('secondary') or any CSS color" },
  { name: 'coverImage', type: 'string', description: 'An image painted on the cover (same-origin or CORS-enabled)' },
  { name: 'hint', type: 'string', description: "Text on the cover (defaults to the locale's “Scratch here”); empty for none" },
  { name: 'brushSize', type: 'number', default: '36', description: 'Width of the scratch in px' },
  { name: 'threshold', type: 'number', default: '0.55', description: 'Share scratched off at which the rest clears by itself' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'No scratching' },
]
const events: EventDef[] = [
  { name: 'progress', payload: 'share: number', description: 'How much is scratched off, 0 to 1' },
  { name: 'revealed', description: 'Once, when the cover is gone' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MScratchCard</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A scratch-off cover over any content. Scratch with a finger or the mouse; past <code>threshold</code> the rest
      fades away and <code>revealed</code> fires. Size it with a class. Keyboard and screen-reader users get a Reveal
      button instead (Tab to it), and the content stays hidden from them until then.
    </p>

    <ComponentDemo title="Coupon" description="Scratch the card; confetti when it's revealed." :code="code">
      <div class="flex w-full flex-col items-center gap-3">
        <MScratchCard ref="card" class="h-44 w-72" cover-color="secondary" @progress="progress = $event" @revealed="fire()">
          <div class="flex h-full flex-col items-center justify-center gap-1 bg-tertiary-container text-on-tertiary-container">
            <MIcon name="redeem" :size="32" />
            <span class="text-display-small font-medium">20% OFF</span>
            <code class="text-label-large">SPRING-20</code>
          </div>
        </MScratchCard>
        <span class="text-body-small text-on-surface-variant">{{ Math.round(progress * 100) }}% scratched</span>
        <MButton variant="tonal" icon="refresh" @click="card?.reset(); progress = 0">New card</MButton>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots and Methods</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><code>#default</code>: what's under the cover</li>
      <li><code>#cover</code>: extra content over the cover, gone at the first scratch</li>
      <li><code>reveal()</code>, <code>reset()</code> (template ref)</li>
    </ul>

    <ComponentPager current="MScratchCard" />
  </div>
</template>
