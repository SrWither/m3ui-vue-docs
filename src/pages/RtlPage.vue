<script setup lang="ts">
import { MButton, MCard, MIcon, MSlider, MSwitch, MTextField, MBadge, MIconButton, MProgressBar, MCircleProgressBar, MLoadingIndicator } from '@m3ui-vue/m3ui-vue'
import { MCodeEditor } from '@m3ui-vue/m3ui-vue/code-editor'
import { ref } from 'vue'
import { siteDirection, setSiteDirection } from '@/composables/useSiteDirection'

const name = ref('')
const volume = ref(30)
const wifi = ref(true)

const htmlCode = `<!-- index.html: the whole app reads right to left -->
<html lang="ar" dir="rtl">`

const runtimeCode = `// Switching at runtime, e.g. with the language
import { watch } from 'vue'
import { currentLocale } from './locale'

watch(currentLocale, (locale) => {
  const rtl = ['ar', 'he', 'fa', 'ur'].includes(locale.lang)
  document.documentElement.dir = rtl ? 'rtl' : 'ltr'
  document.documentElement.lang = locale.lang
}, { immediate: true })`

const localeCode = `import { createM3UI } from '@m3ui-vue/m3ui-vue'
import { arLocale } from '@m3ui-vue/m3ui-vue/locales'

app.use(createM3UI({ locale: arLocale }))`

const sectionCode = `<!-- Only part of the page: a quoted message, a preview pane -->
<div dir="rtl" lang="ar">
  <MTextField label="الاسم" />
</div>`

const ownCode = `<!-- Your own layout: logical utilities mirror by themselves -->
<div class="ms-4 ps-3 border-s text-start">…</div>   <!-- not ml-4 pl-3 border-l text-left -->
<div class="absolute end-2 top-2">…</div>          <!-- not right-2 -->
<MIcon name="arrow_forward" />                      <!-- mirrored automatically -->
<MIcon name="star" mirror />                        <!-- or on request -->
<div class="m3-rtl:-scale-x-100">…</div>            <!-- m3-rtl: for the rest -->`

const sideCode = `<!-- start / end follow the reading direction; left / right don't -->
<MNavigationDrawer v-model="open" side="start" />   <!-- the default -->
<MBadge position="top-end" :count="3" />            <!-- the default -->
<MMenu align="end" />                               <!-- the default -->`

const ssrCode = `// Server-side rendering: the server has no page to read the direction from
app.use(createM3UI({ dir: 'rtl', isHydrating: () => nuxtApp.isHydrating }))

// Nuxt (@m3ui-vue/nuxt): the module's dir option, or app.head.htmlAttrs.dir
export default defineNuxtConfig({
  modules: ['@m3ui-vue/nuxt'],
  m3ui: { dir: 'rtl' }, // also sets dir on <html>
})`
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">Right to left (RTL)</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      For Arabic, Hebrew, Persian or Urdu, the layout reads from the right. Set
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">dir="rtl"</code>
      and the components mirror: spacing, alignment, which edge a drawer or a menu opens from, directional icons,
      sliders, switches, swipes and arrow keys.
    </p>

    <MCard class="mb-8 flex flex-wrap items-center gap-4 p-4">
      <MIcon name="format_textdirection_r_to_l" :size="22" class="shrink-0 text-primary" />
      <div class="min-w-0 flex-1">
        <p class="text-body-medium font-medium text-on-surface">Try the whole site right to left</p>
        <p class="text-body-medium text-on-surface-variant">
          The direction button in the top bar flips every page and demo; picking العربية in the language menu
          does too. This page's own text stays in English.
        </p>
      </div>
      <MButton
        :variant="siteDirection === 'rtl' ? 'tonal' : 'filled'"
        :icon="siteDirection === 'rtl' ? 'format_textdirection_l_to_r' : 'format_textdirection_r_to_l'"
        @click="setSiteDirection(siteDirection === 'rtl' ? 'ltr' : 'rtl')"
      >
        {{ siteDirection === 'rtl' ? 'Back to left to right' : 'Switch to right to left' }}
      </MButton>
    </MCard>

    <h2 class="mb-4 text-headline-small font-medium">Turning it on</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      The library reads the direction from the page, like the browser does: put
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">dir</code> on
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">&lt;html&gt;</code>. There's no
      option to pass in an app rendered in the browser (for server rendering, see below): menus, dialogs and drawers are rendered at the end of the body, so they pick it up from there.
    </p>
    <MCodeEditor :model-value="htmlCode" language="html" :readonly="true" :line-numbers="false" min-height="40px" class="mb-4" />
    <p class="mb-3 text-body-medium text-on-surface-variant">
      To switch it with the language, set it from your locale. Components that decide something once (the edge a
      drawer sits on) follow the change on <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">&lt;html&gt;</code>
      and <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">&lt;body&gt;</code> live.
    </p>
    <MCodeEditor :model-value="runtimeCode" language="typescript" :readonly="true" :line-numbers="false" min-height="40px" class="mb-4" />
    <p class="mb-3 text-body-medium text-on-surface-variant">
      The direction and the language are separate: the strings come from the locale. There's an Arabic preset.
    </p>
    <MCodeEditor :model-value="localeCode" language="typescript" :readonly="true" :line-numbers="false" min-height="40px" class="mb-4" />
    <p class="mb-3 text-body-medium text-on-surface-variant">
      A <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">dir</code> on any element mirrors
      just what's inside it. Popups opened from there follow the page's direction, though, since they live outside it.
    </p>
    <MCodeEditor :model-value="sectionCode" language="html" :readonly="true" :line-numbers="false" min-height="40px" class="mb-10" />

    <h2 class="mb-4 text-headline-small font-medium">Server-side rendering</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Layout mirrors through CSS, so server-rendered HTML is right from the start. What a component decides by the
      direction while rendering (the edge <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MNavigationDrawer</code>
      sits on) can't read the page on the server: pass the direction to
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">createM3UI({ dir })</code>, or it
      renders left to right there and jumps once hydrated.
    </p>
    <MCodeEditor :model-value="ssrCode" language="typescript" :readonly="true" :line-numbers="false" min-height="40px" class="mb-10" />

    <h2 class="mb-4 text-headline-small font-medium">Side by side</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      The same components left to right and right to left. Drag the slider, use its arrow keys, flip the switch.
      Linear progress fills from the start edge, as in Compose; circular indicators and the loading indicator keep
      turning clockwise, since Compose doesn't mirror them either.
    </p>
    <div class="mb-10 grid gap-4 md:grid-cols-2">
      <MCard v-for="dir in ['ltr', 'rtl']" :key="dir" :dir="dir" class="flex flex-col gap-4 p-4">
        <p class="text-label-large text-on-surface-variant">{{ dir === 'rtl' ? 'dir="rtl"' : 'dir="ltr"' }}</p>
        <MTextField v-model="name" :label="dir === 'rtl' ? 'الاسم' : 'Name'" leading-icon="person" clearable />
        <MSlider v-model="volume" :label="dir === 'rtl' ? 'مستوى الصوت' : 'Volume'" show-value />
        <div class="flex items-center justify-between gap-3">
          <span class="text-body-large">{{ dir === 'rtl' ? 'واي فاي' : 'Wi-Fi' }}</span>
          <MSwitch v-model="wifi" />
        </div>
        <div class="flex items-center gap-2">
          <MIconButton icon="arrow_back" :label="dir === 'rtl' ? 'رجوع' : 'Back'" />
          <MBadge :count="3"><MIcon name="mail" /></MBadge>
          <MButton class="ms-auto" icon="arrow_forward" icon-pos="trailing">{{ dir === 'rtl' ? 'التالي' : 'Next' }}</MButton>
        </div>
        <MProgressBar variant="linear" :value="volume" />
        <MProgressBar variant="wavy" :value="volume" />
        <MProgressBar variant="linear" indeterminate />
        <MProgressBar variant="wavy" indeterminate />
        <div class="flex items-center gap-4">
          <MCircleProgressBar variant="circle" :value="volume" />
          <MCircleProgressBar variant="wavy" :value="volume" />
          <MCircleProgressBar variant="wavy" indeterminate />
          <MLoadingIndicator />
        </div>
      </MCard>
    </div>

    <h2 class="mb-4 text-headline-small font-medium">Start and end</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Props that pick an edge take <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">start</code>/<code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">end</code>,
      which swap sides right to left, and their defaults use them, so nothing changes left to right.
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">left</code>/<code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">right</code>
      still mean the physical edge, for the few places that need it.
    </p>
    <MCodeEditor :model-value="sideCode" language="html" :readonly="true" :line-numbers="false" min-height="40px" class="mb-10" />

    <h2 class="mb-4 text-headline-small font-medium">Your own layout</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      For what you build around the components, use Tailwind's logical utilities instead of the left/right ones, and
      the <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">m3-rtl:</code> variant for the rest
      (the theme adds it: unlike Tailwind's <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">rtl:</code>,
      it goes by the nearest <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">dir</code>, so a
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">dir="ltr"</code> block inside a right-to-left page stays as it is).
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MIcon</code> mirrors the icons that
      point along the text (arrows, chevrons, send, undo…) and leaves the others alone; its
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">mirror</code> prop forces it either
      way.
    </p>
    <MCodeEditor :model-value="ownCode" language="html" :readonly="true" :line-numbers="false" min-height="40px" class="mb-10" />

    <h2 class="mb-4 text-headline-small font-medium">What stays left to right</h2>
    <ul class="mb-10 list-inside list-disc space-y-1 text-body-medium text-on-surface-variant">
      <li>Code and data: <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MCodeEditor</code>, <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MTerminal</code>, <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MDiffViewer</code>, the JSON viewer and editor, and the boxes of <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MPinInput</code>, as codes are typed.</li>
      <li>Media playback: the seek bar and player controls, which M3 never mirrors.</li>
      <li>Canvases with their own coordinates: maps, charts, the Gantt and resource timelines, flow diagrams, floor plans, drawing, image cropping, PDFs and spreadsheets.</li>
    </ul>
  </div>
</template>
