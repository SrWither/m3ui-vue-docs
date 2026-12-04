<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { MCard, MButton, MChip, MTextField, MSegmentedButton } from '@m3ui-vue/m3ui-vue'
import type { SegmentedOption } from '@m3ui-vue/m3ui-vue'
import { MCodeEditor } from '@m3ui-vue/m3ui-vue/code-editor'
import {
  activeFontId, activeMonoFontId, fontOptions, monoFontOptions, fontStack, loadFontPreviews, setSiteFont, setSiteMonoFont,
} from '@/composables/useSiteFont'

// Same site-wide font state as the navbar's font menu
onMounted(loadFontPreviews)

const demoText = ref('Hello, Material 3')

const monoSample = `function greet(name: string) {
  return \`Hello, \${name}!\` // 0O 1lI {} => !== ===
}`

// ── Type scale ───────────────────────────────────────────────────────────────

const typeStyle = ref<'regular' | 'emphasized'>('regular')
const typeScaleOptions: SegmentedOption[] = [
  { value: 'regular', label: 'Regular' },
  { value: 'emphasized', label: 'Emphasized' },
]
const typeScale = [
  { cls: 'text-display-large', emphasized: 'text-display-large-emphasized', weight: 500, size: '57 / 64' },
  { cls: 'text-display-medium', emphasized: 'text-display-medium-emphasized', weight: 500, size: '45 / 52' },
  { cls: 'text-display-small', emphasized: 'text-display-small-emphasized', weight: 500, size: '36 / 44' },
  { cls: 'text-headline-large', emphasized: 'text-headline-large-emphasized', weight: 500, size: '32 / 40' },
  { cls: 'text-headline-medium', emphasized: 'text-headline-medium-emphasized', weight: 500, size: '28 / 36' },
  { cls: 'text-headline-small', emphasized: 'text-headline-small-emphasized', weight: 500, size: '24 / 32' },
  { cls: 'text-title-large', emphasized: 'text-title-large-emphasized', weight: 500, size: '22 / 28' },
  { cls: 'text-title-medium', emphasized: 'text-title-medium-emphasized', weight: 700, size: '16 / 24' },
  { cls: 'text-title-small', emphasized: 'text-title-small-emphasized', weight: 700, size: '14 / 20' },
  { cls: 'text-body-large', emphasized: 'text-body-large-emphasized', weight: 500, size: '16 / 24' },
  { cls: 'text-body-medium', emphasized: 'text-body-medium-emphasized', weight: 500, size: '14 / 20' },
  { cls: 'text-body-small', emphasized: 'text-body-small-emphasized', weight: 500, size: '12 / 16' },
  { cls: 'text-label-large', emphasized: 'text-label-large-emphasized', weight: 700, size: '14 / 20' },
  { cls: 'text-label-medium', emphasized: 'text-label-medium-emphasized', weight: 700, size: '12 / 16' },
  { cls: 'text-label-small', emphasized: 'text-label-small-emphasized', weight: 700, size: '11 / 16' },
]

// ── Code samples ─────────────────────────────────────────────────────────────

const defaultsCode = `/* theme.css */
@theme {
  --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
  --font-mono: 'Roboto Mono', ui-monospace, 'Fira Code', Consolas, monospace;
  --font-brand: var(--font-sans); /* display + headline styles */
}`

const overrideCode = `@import 'tailwindcss';
@import '@m3ui-vue/m3ui-vue/theme';
@import '@m3ui-vue/m3ui-vue/palettes';
@import '@m3ui-vue/m3ui-vue/styles';

@theme {
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  /* optional: a brand face for display and headline text only */
  --font-brand: 'Fraunces', Georgia, serif;
}`

const fontsourceInstallCode = `pnpm add @fontsource/inter @fontsource/jetbrains-mono`

const fontsourceCssCode = `@import '@fontsource/inter/400.css';
@import '@fontsource/inter/500.css';
@import '@fontsource/inter/700.css';
@import '@fontsource/jetbrains-mono/400.css';`

const fontFaceCode = `/* Font files in public/fonts/ */
@font-face {
  font-family: 'Brand Sans';
  src: url('/fonts/brand-sans-regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'Brand Sans';
  src: url('/fonts/brand-sans-medium.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
}

@theme {
  --font-sans: 'Brand Sans', system-ui, sans-serif;
}`

const runtimeCode = `// Switch the font at runtime — every component follows, including MChart's canvas
document.documentElement.style.setProperty('--font-sans', "'Inter', system-ui, sans-serif")

// Back to the theme default
document.documentElement.style.removeProperty('--font-sans')`
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">Typography</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      M3UI uses Roboto by default, but it isn't required — every component reads its typeface from two CSS tokens,
      so you can swap in any font you like.
    </p>

    <!-- Tokens -->
    <h2 class="mb-4 text-headline-small font-medium">Font tokens</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">--font-sans</code> is used for all UI text;
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">--font-mono</code> for code in
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MCodeEditor</code> and
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">MMarkdown</code>.
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">--font-brand</code> is M3's brand
      typeface: the display and headline styles use it, while title, body and label keep the plain one. It follows
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">--font-sans</code> until you set it.
      The library doesn't ship the font files — if Roboto isn't loaded, text falls back to the system font.
    </p>
    <div class="mb-10">
      <MCodeEditor :model-value="defaultsCode" language="css" :readonly="true" :line-numbers="false" min-height="50px" max-height="150px" />
    </div>

    <!-- Live preview -->
    <h2 class="mb-4 text-headline-small font-medium">Live Preview</h2>
    <MCard class="mb-10 p-6">
      <p class="mb-4 text-body-medium text-on-surface-variant">
        Pick a Google Font — the whole site switches by loading it and setting <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">--font-sans</code> (or <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">--font-mono</code>) on <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">&lt;html&gt;</code>.
        This switcher is part of this docs site, not the library — M3UI only reads the tokens, so how your app picks fonts is up to you.
        Your choice is remembered, and you can also change it from the <strong>Font</strong> menu in the top bar.
      </p>
      <div class="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
        <button
          v-for="f in fontOptions"
          :key="f.id"
          type="button"
          class="cursor-pointer rounded-xl border-2 px-3 py-2 text-start transition-colors"
          :class="activeFontId === f.id
            ? 'border-primary bg-primary-container/30'
            : 'border-outline-variant bg-surface-container hover:bg-surface-container-high'"
          @click="setSiteFont(f.id)"
        >
          <span class="block text-title-medium" :style="{ fontFamily: fontStack(f) }">{{ f.label }}</span>
          <span class="block text-label-small text-on-surface-variant">{{ f.family ? 'Google Fonts' : 'Default' }}</span>
        </button>
      </div>
      <p class="mb-1 text-headline-medium">The quick brown fox</p>
      <p class="mb-4 text-body-large text-on-surface-variant">jumps over the lazy dog — 0123456789</p>
      <div class="flex flex-wrap items-center gap-3">
        <MButton>Primary</MButton>
        <MButton variant="tonal">Tonal</MButton>
        <MChip>Chip</MChip>
        <MTextField v-model="demoText" label="Text field" class="w-64" />
      </div>

      <p class="mb-3 mt-8 text-title-medium font-medium">Code font</p>
      <div class="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
        <button
          v-for="f in monoFontOptions"
          :key="f.id"
          type="button"
          class="cursor-pointer rounded-xl border-2 px-3 py-2 text-start transition-colors"
          :class="activeMonoFontId === f.id
            ? 'border-primary bg-primary-container/30'
            : 'border-outline-variant bg-surface-container hover:bg-surface-container-high'"
          @click="setSiteMonoFont(f.id)"
        >
          <span class="block text-title-small" :style="{ fontFamily: fontStack(f, 'mono') }">{{ f.label }}</span>
          <span class="block text-label-small text-on-surface-variant">{{ f.family ? 'Google Fonts' : 'Default' }}</span>
        </button>
      </div>
      <MCodeEditor :model-value="monoSample" language="typescript" :readonly="true" :line-numbers="false" min-height="50px" max-height="120px" />
    </MCard>

    <!-- Change the font -->
    <h2 class="mb-4 text-headline-small font-medium">Using a different font</h2>

    <h3 class="mb-2 text-title-medium font-medium">1. Load the font</h3>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      From a CDN (a Google Fonts <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">&lt;link&gt;</code>, same as in Setup), or self-hosted with
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">@fontsource/*</code> so no third-party requests are made:
    </p>
    <MCodeEditor :model-value="fontsourceInstallCode" language="javascript" :readonly="true" :line-numbers="false" min-height="50px" max-height="80px" class="mb-3" />
    <MCodeEditor :model-value="fontsourceCssCode" language="css" :readonly="true" :line-numbers="false" min-height="50px" max-height="150px" class="mb-3" />
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Or with your own font files and <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">@font-face</code>:
    </p>
    <MCodeEditor :model-value="fontFaceCode" language="css" :readonly="true" :line-numbers="false" min-height="50px" max-height="400px" class="mb-6" />

    <h3 class="mb-2 text-title-medium font-medium">2. Override the tokens</h3>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      In your main stylesheet, after importing the theme:
    </p>
    <MCodeEditor :model-value="overrideCode" language="css" :readonly="true" :line-numbers="false" min-height="50px" max-height="250px" class="mb-6" />

    <h3 class="mb-2 text-title-medium font-medium">Switching at runtime</h3>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      There's no built-in font switcher (fonts need loading, unlike palettes), but since everything reads the token, one line does it:
    </p>
    <MCodeEditor :model-value="runtimeCode" language="javascript" :readonly="true" :line-numbers="false" min-height="50px" max-height="150px" class="mb-10" />

    <!-- Type scale -->
    <h2 class="mb-4 text-headline-small font-medium">Type Scale</h2>
    <p class="mb-4 text-body-medium text-on-surface-variant">
      The full M3 type scale is available as Tailwind utilities (size / line height in px), each with M3's letter
      spacing (tracking: −0.25px for display large, 0.5px for body large and the small labels, and so on). Each
      style also has an emphasized version from Material 3 Expressive (<code>text-title-large-emphasized</code>
      and so on): the same size and spacing, heavier (medium or bold), for the text that should stand out.
    </p>
    <MSegmentedButton v-model="typeStyle" :options="typeScaleOptions" density="compact" class="mb-4" />
    <MCard class="overflow-hidden">
      <div
        v-for="t in typeScale"
        :key="t.cls"
        class="flex flex-col gap-1 border-b border-outline-variant px-4 py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-4"
      >
        <div class="w-72 shrink-0">
          <code class="text-label-medium text-primary">{{ typeStyle === 'emphasized' ? t.emphasized : t.cls }}</code>
          <span class="ms-2 text-label-small text-on-surface-variant">{{ t.size }}{{ typeStyle === 'emphasized' ? ` · weight ${t.weight}` : '' }}</span>
        </div>
        <span :class="typeStyle === 'emphasized' ? t.emphasized : t.cls" class="min-w-0 truncate">Material Design 3</span>
      </div>
    </MCard>
  </div>
</template>
