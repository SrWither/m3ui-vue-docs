<script setup lang="ts">
import { MCard, MButton, MIcon } from '@m3ui-vue/m3ui-vue'
import { MCodeEditor } from '@m3ui-vue/m3ui-vue/code-editor'

// M3's spacing scale (MeasurementTokens, md.sys.measurement.space*): an 8dp scale with a few nested steps
const scale = [
  { token: 'space-0', px: 0 },
  { token: 'space-25', px: 2 },
  { token: 'space-50', px: 4 },
  { token: 'space-75', px: 6 },
  { token: 'space-100', px: 8 },
  { token: 'space-125', px: 10 },
  { token: 'space-150', px: 12 },
  { token: 'space-175', px: 14 },
  { token: 'space-200', px: 16 },
  { token: 'space-250', px: 20 },
  { token: 'space-300', px: 24 },
  { token: 'space-400', px: 32 },
  { token: 'space-450', px: 36 },
  { token: 'space-500', px: 40 },
  { token: 'space-600', px: 48 },
  { token: 'space-700', px: 56 },
  { token: 'space-800', px: 64 },
  { token: 'space-900', px: 72 },
]

const tokensCode = `/* theme.css */
@theme {
  --spacing-space-0: 0px;
  --spacing-space-25: 2px;
  --spacing-space-50: 4px;
  --spacing-space-75: 6px;
  --spacing-space-100: 8px;
  --spacing-space-125: 10px;
  --spacing-space-150: 12px;
  --spacing-space-175: 14px;
  --spacing-space-200: 16px;
  --spacing-space-250: 20px;
  --spacing-space-300: 24px;
  --spacing-space-400: 32px;
  --spacing-space-450: 36px;
  --spacing-space-500: 40px;
  --spacing-space-600: 48px;
  --spacing-space-700: 56px;
  --spacing-space-800: 64px;
  --spacing-space-900: 72px;
}`

const usageCode = `<!-- Padding and gap on the container, not margins on the children -->
<div class="flex items-center gap-space-200 px-space-300 py-space-200">…</div>

<!-- Leading / trailing: logical, so they swap sides right to left -->
<div class="ps-space-200 pe-space-100">…</div>

<!-- In your own CSS -->
.panel { padding: var(--spacing-space-300); gap: var(--spacing-space-150); }`

const adaptCode = `<!-- Wider margins from the medium breakpoint up -->
<main class="px-space-200 md:px-space-300">…</main>`
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">Spacing</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Material 3's spacing scale, as Tailwind utilities and CSS variables. It's measured on an 8dp scale, where
      <code>space-100</code> is 8px, with a few nested steps (2, 4, 6, 10…) that layouts and components use. Apply it
      to the padding, gaps and margins of your own surfaces so they line up with the components.
    </p>

    <h2 class="mb-4 text-headline-small font-medium">Spacing scale</h2>
    <p class="mb-4 text-body-medium text-on-surface-variant">
      Each step works with every spacing utility: <code>p-</code>, <code>px-</code>, <code>ps-</code>,
      <code>gap-</code>, <code>m-</code>, <code>ms-</code>, <code>w-</code>, <code>h-</code>, <code>inset-</code> and
      the rest. Tailwind's own numeric scale (<code>p-4</code>, <code>gap-2</code>) stays as it is.
    </p>
    <MCard class="mb-10 overflow-hidden">
      <div
        v-for="s in scale"
        :key="s.token"
        class="flex items-center gap-4 border-b border-outline-variant px-4 py-3 last:border-b-0"
      >
        <div class="w-20 shrink-0">
          <div class="h-6 rounded-xs bg-primary" :style="{ width: `${s.px}px` }" />
        </div>
        <code class="min-w-0 flex-1 text-label-medium text-primary">{{ s.token }}</code>
        <span class="shrink-0 text-label-large text-on-surface-variant">{{ s.px }}px</span>
      </div>
    </MCard>

    <h2 class="mb-4 text-headline-small font-medium">Padding, gaps and margins</h2>
    <p class="mb-4 text-body-medium text-on-surface-variant">
      <strong>Padding</strong> is the space inside an element, <strong>gaps</strong> the space between elements in
      a container, and <strong>margins</strong> the space outside an element. M3 prefers padding and gaps on the
      parent over margins on each child: they space everything inside uniformly and need fewer tokens. Leading and
      trailing edges swap sides right to left, so use the logical utilities (<code>ps-</code>/<code>pe-</code>,
      <code>ms-</code>/<code>me-</code>).
    </p>
    <MCard variant="outlined" class="mb-10 p-6">
      <div class="flex flex-wrap items-center gap-space-100 rounded-full bg-surface-container-high px-space-200 py-space-100">
        <MIcon name="search" class="text-on-surface-variant" />
        <span class="flex-1 text-body-large text-on-surface-variant">Search</span>
        <MButton variant="tonal" size="sm">Go</MButton>
      </div>
      <p class="mt-4 text-body-small text-on-surface-variant">
        <code>px-space-200 py-space-100 gap-space-100</code> on the container; no margins on the children.
      </p>
    </MCard>

    <h2 class="mb-4 text-headline-small font-medium">Tokens</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Defined in the library's <code>theme.css</code>. Override any of them in your own <code>@theme</code> block,
      after the imports, to change every utility that uses it.
    </p>
    <MCodeEditor :model-value="tokensCode" language="css" :readonly="true" :line-numbers="false" min-height="50px" max-height="260px" class="mb-6" />

    <h2 class="mb-4 text-headline-small font-medium">Using them</h2>
    <MCodeEditor :model-value="usageCode" language="vue" :readonly="true" :line-numbers="false" min-height="50px" max-height="200px" class="mb-6" />

    <h2 class="mb-4 text-headline-small font-medium">Adapting to the breakpoint</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Spacing should adapt to the context, like a phone versus a desktop. Combine the tokens with breakpoint
      variants, or with
      <RouterLink to="/composables/usewindowsizeclass" class="text-primary underline">useWindowSizeClass</RouterLink>
      to follow an element's own width.
    </p>
    <MCodeEditor :model-value="adaptCode" language="vue" :readonly="true" :line-numbers="false" min-height="50px" max-height="120px" />
  </div>
</template>
