<script setup lang="ts">
import { ref } from 'vue'
import { MPagination } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'

const paginationProps: PropDef[] = [
  { name: 'page', type: 'number', description: 'Current page (1-based)' },
  { name: 'perPage', type: 'number', description: 'Items per page' },
  { name: 'total', type: 'number', description: 'Total number of items' },
  { name: 'variant', type: "'simple' | 'pages'", default: "'simple'", description: 'simple: range label + previous/next. pages: the page numbers between previous and next' },
  { name: 'siblings', type: 'number', default: '1', description: 'With pages: how many pages show on each side of the current one before a gap (…)' },
  { name: 'showFirstLast', type: 'boolean', default: 'false', description: 'Adds first-page and last-page buttons at the ends' },
  { name: 'showRange', type: 'boolean', default: 'false', description: 'With pages: also show the range label (“1–10 of 25”)' },
]

const paginationEvents = [
  { name: 'update:page', payload: 'number', description: 'Emitted when a page button is clicked — drive page with it for v-model-style two-way binding' },
]

const page = ref(1)
const smallPage = ref(1)
const numberedPage = ref(7)
const numberedPage2 = ref(1)
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MPagination</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Page navigation: previous/next with an automatically computed range label, or the page numbers themselves
      (variant="pages"). Its texts (“1–10 of 25”, “Page 1 of 3” and the buttons’ labels) come from the app’s locale.
    </p>

    <ComponentDemo
      title="Pagination"
      description="Page navigation with automatic page range calculation."
      :code="`<MPagination :page=&quot;page&quot; :per-page=&quot;10&quot; :total=&quot;87&quot; @update:page=&quot;page = $event&quot; />`"
      :script="`const page = ref(1)`"
    >
      <div class="flex w-full flex-col items-center gap-4">
        <MPagination :page="page" :per-page="10" :total="87" @update:page="page = $event" />
        <span class="text-body-medium text-on-surface-variant">
          Page {{ page }} of {{ Math.ceil(87 / 10) }} — showing items {{ (page - 1) * 10 + 1 }}–{{ Math.min(page * 10, 87) }} of 87
        </span>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Page numbers"
      description="variant=&quot;pages&quot; shows the first and last page, the current one with siblings on each side, and a gap (…) only where it hides two or more pages, so the bar keeps its width while you page through. showFirstLast adds jump-to-end buttons (in either variant); showRange adds the range label."
      :code="`<MPagination v-model:page=&quot;page&quot; :per-page=&quot;10&quot; :total=&quot;200&quot; variant=&quot;pages&quot; />
<MPagination v-model:page=&quot;page&quot; :per-page=&quot;25&quot; :total=&quot;1000&quot; variant=&quot;pages&quot; :siblings=&quot;2&quot; show-first-last show-range />`"
      :script="`const page = ref(7)`"
    >
      <div class="flex w-full flex-col items-stretch gap-6">
        <MPagination v-model:page="numberedPage" :per-page="10" :total="200" variant="pages" />
        <MPagination v-model:page="numberedPage2" :per-page="25" :total="1000" variant="pages" :siblings="2" show-first-last show-range />
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Small Total"
      description="With a total smaller than perPage, there's only one page and both buttons stay disabled."
      :code="`<MPagination :page=&quot;page&quot; :per-page=&quot;10&quot; :total=&quot;4&quot; @update:page=&quot;page = $event&quot; />`"
    >
      <MPagination :page="smallPage" :per-page="10" :total="4" @update:page="smallPage = $event" />
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="paginationProps" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="paginationEvents" />

    <ComponentPager current="MPagination" />
  </div>
</template>
