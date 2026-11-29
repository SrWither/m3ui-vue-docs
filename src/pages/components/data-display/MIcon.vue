<script setup lang="ts">
import { MIcon } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'

const iconProps: PropDef[] = [
  { name: 'name', type: 'string', description: 'Material Symbol name (e.g. "settings", "favorite") — required' },
  { name: 'size', type: 'number', default: '24', description: 'Icon size in px' },
  { name: 'filled', type: 'boolean', default: 'false', description: "Filled glyph (the font's FILL axis), as M3 draws a selected icon. Needs the font loaded with FILL, as in Setup" },
  { name: 'mirror', type: 'boolean', description: 'Mirror the glyph in a right-to-left layout. By default only the icons that point along the text are (arrows, chevrons, send, undo, redo, lists…); true or false forces it for this one' },
  { name: 'label', type: 'string', description: 'What the icon means, when nothing next to it says so: it becomes an image with this name. Without it the icon is decorative and hidden from screen readers, which would otherwise read its name (e.g. "arrow_drop_down")' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MIcon</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Renders a Material Symbols Outlined glyph by name. Color follows the surrounding text color
      (set it with a Tailwind text-* class).
    </p>

    <ComponentDemo
      title="Icons"
      description="Renders Material Symbols Outlined. Browse all icons at fonts.google.com/icons."
      :code="`<template>
  <MIcon name=&quot;home&quot; />
  <MIcon name=&quot;favorite&quot; :size=&quot;32&quot; class=&quot;text-error&quot; />
  <MIcon name=&quot;settings&quot; :size=&quot;32&quot; class=&quot;text-primary&quot; />
  <MIcon name=&quot;palette&quot; :size=&quot;32&quot; class=&quot;text-tertiary&quot; />
</template>`"
    >
      <MIcon name="home" :size="32" />
      <MIcon name="favorite" :size="32" class="text-error" />
      <MIcon name="settings" :size="32" class="text-primary" />
      <MIcon name="palette" :size="32" class="text-tertiary" />
      <MIcon name="notifications" :size="32" class="text-secondary" />
      <MIcon name="code" :size="32" class="text-on-surface-variant" />
      <MIcon name="widgets" :size="32" />
      <MIcon name="rocket_launch" :size="32" class="text-primary" />
    </ComponentDemo>

    <ComponentDemo
      title="Sizes"
      description="Scale icons to any pixel size."
      :code="`<template>
  <MIcon name=&quot;star&quot; :size=&quot;16&quot; />
  <MIcon name=&quot;star&quot; :size=&quot;24&quot; />
  <MIcon name=&quot;star&quot; :size=&quot;32&quot; />
  <MIcon name=&quot;star&quot; :size=&quot;48&quot; />
</template>`"
    >
      <div class="flex flex-col items-start gap-3">
        <div class="flex items-center gap-2">
          <MIcon name="star" :size="16" class="text-primary" />
          <span class="text-label-small text-on-surface-variant">16</span>
        </div>
        <div class="flex items-center gap-2">
          <MIcon name="star" :size="24" class="text-primary" />
          <span class="text-label-small text-on-surface-variant">24</span>
        </div>
        <div class="flex items-center gap-2">
          <MIcon name="star" :size="32" class="text-primary" />
          <span class="text-label-small text-on-surface-variant">32</span>
        </div>
        <div class="flex items-center gap-2">
          <MIcon name="star" :size="48" class="text-primary" />
          <span class="text-label-small text-on-surface-variant">48</span>
        </div>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Filled"
      description="filled switches the glyph to its filled version. Material 3 uses it for selected icons, e.g. the active tab of a navigation bar."
      :code="`<MIcon name=&quot;favorite&quot; />
<MIcon name=&quot;favorite&quot; filled />`"
    >
      <div class="flex flex-wrap items-center gap-6">
        <div v-for="n in ['favorite', 'home', 'star', 'bookmark', 'notifications']" :key="n" class="flex items-center gap-2">
          <MIcon :name="n" :size="32" class="text-primary" />
          <MIcon :name="n" :size="32" filled class="text-primary" />
        </div>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="iconProps" />

    <ComponentPager current="MIcon" />
  </div>
</template>
