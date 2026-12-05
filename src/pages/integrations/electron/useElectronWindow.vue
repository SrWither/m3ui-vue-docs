<script setup lang="ts">
import { useElectronWindow } from '@m3ui-vue/electron'
import PropsTable from '@/components/PropsTable.vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'

const code = 'rounded bg-surface-container-high px-1.5 py-0.5 text-primary'
const win = useElectronWindow()

const stateCode = `<script setup lang="ts">
import { useElectronWindow } from '@m3ui-vue/electron'

const win = useElectronWindow()
<\/script>

<template>
  <!-- the same app in a browser: isElectron is false and nothing is ever ready -->
  <MBanner v-if="!win.isElectron">Download the desktop app for offline work</MBanner>
  <MIconButton
    :icon="win.maximized.value ? 'close_fullscreen' : 'open_in_full'"
    label="Maximize"
    @click="win.toggleMaximize()"
  />
</template>`

const progressCode = `<script setup lang="ts">
import { watch } from 'vue'
import { useElectronWindow } from '@m3ui-vue/electron'

const win = useElectronWindow()

async function exportAll(files: File[]) {
  win.setProgress('indeterminate')          // while counting (animates on Windows)
  for (const [i, f] of files.entries()) {
    await exportOne(f)
    win.setProgress((i + 1) / files.length) // 0–1 on the taskbar button / dock icon
  }
  win.setProgress(null)                     // remove it
  win.requestAttention()                    // flash the taskbar / bounce the dock if the user is elsewhere
}

// unread count on the dock / launcher icon; 0 clears it
watch(unread, (n) => win.setBadge(n))
<\/script>`

const accentCode = `<script setup lang="ts">
import { watchEffect } from 'vue'
import { useColorPalette } from '@m3ui-vue/m3ui-vue'
import { useElectronWindow } from '@m3ui-vue/electron'

// Opt-in: only if you WANT the app to take the user's system color.
// Without this your palette stays yours (a green app stays green).
const { setSeed } = useColorPalette()
const { accentColor } = useElectronWindow()

watchEffect(() => {
  if (accentColor.value) setSeed(accentColor.value) // live: Windows sends changes as they happen
})
<\/script>`

const ownBarCode = `<script setup lang="ts">
import { useElectronWindow } from '@m3ui-vue/electron'

const win = useElectronWindow()
<\/script>

<template>
  <!-- app-region: drag moves the window; its buttons need app-region: no-drag.
       With native controls, leave the system buttons their room with the Window Controls Overlay area -->
  <header
    :style="{
      appRegion: 'drag',
      height: win.titleBarHeight.value + 'px',
      paddingInlineEnd: 'calc(100vw - env(titlebar-area-x, 0px) - env(titlebar-area-width, 100vw))',
    }"
  >
    <MIconButton icon="menu" label="Menu" style="app-region: no-drag" />
  </header>
</template>
<!-- and tell the native buttons your colors: win.setOverlay({ color: '#f3edf7', symbolColor: '#49454f' }) -->`

const refs: PropDef[] = [
  { name: 'isElectron', type: 'boolean', description: "The preload's bridge is there. False in a browser: then every action does nothing" },
  { name: 'ready', type: 'Ref<boolean>', description: 'The main process answered; the values below are real from here on' },
  { name: 'controls', type: "Ref<'native' | 'custom'>", description: 'The mode chosen in m3WindowOptions()' },
  { name: 'platform', type: 'Ref<string>', description: "process.platform of the main process ('win32', 'darwin', 'linux'); '' until ready" },
  { name: 'isMac', type: 'ComputedRef<boolean>', description: 'platform is darwin' },
  { name: 'titleBarHeight', type: 'Ref<number>', description: 'The bar height set in main (40 by default)' },
  { name: 'maximized / fullscreen / focused', type: 'Ref<boolean>', description: "The window's state, live" },
  { name: 'accentColor', type: 'Ref<string | null>', description: "The system accent color as #rrggbb (Windows, live; macOS); null on Linux. Only exposed, never applied for you" },
]
const actions: PropDef[] = [
  { name: 'minimize() / toggleMaximize() / close()', type: '() => void', description: 'The window buttons. toggleMaximize also leaves full screen' },
  { name: 'setProgress(value)', type: "(number | 'indeterminate' | null) => void", description: 'Taskbar / dock progress, 0–1 (clamped); null removes it' },
  { name: 'setBadge(count)', type: '(number) => void', description: 'Badge on the dock / launcher icon (macOS, Linux Unity launchers); 0 clears it' },
  { name: 'requestAttention()', type: '() => void', description: "Flashes the taskbar button until the window gets focus (Windows, Linux), bounces the dock (macOS). Nothing if it's focused" },
  { name: 'setTheme(theme)', type: "('light' | 'dark' | 'system') => void", description: "Electron's nativeTheme. MTitleBar already keeps it on useTheme(); for an app without the bar" },
  { name: 'setOverlay(colors)', type: '({ color, symbolColor }) => void', description: "Recolors the native buttons (hex). MTitleBar does it; for a bar of your own" },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">useElectronWindow</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      The window your Vue app runs in: its state (reactive) and what the desktop offers around it, the taskbar or dock
      progress, badges, attention and the system accent color. Every caller shares one state, fetched once from the
      main process through the preload's bridge (see <RouterLink to="/integrations/electron" class="text-primary underline">Setup</RouterLink>).
      In a browser it's inert, so the same app runs on the web.
    </p>

    <ComponentDemo title="State" description="Live in Electron. Here, in a browser, it shows what your app sees on the web." :code="stateCode">
      <dl class="grid w-full grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4">
        <div v-for="[k, v] in [['isElectron', win.isElectron], ['ready', win.ready.value], ['platform', win.platform.value || '—'], ['maximized', win.maximized.value]]" :key="String(k)" class="flex justify-between gap-2 rounded-lg bg-surface-container px-2 py-1">
          <dt class="text-label-large text-on-surface-variant">{{ k }}</dt>
          <dd class="font-mono text-body-medium">{{ v }}</dd>
        </div>
      </dl>
    </ComponentDemo>

    <ComponentDemo title="Taskbar, Dock and Attention" description="Progress on the app's taskbar button or dock icon, a badge count, and a flash when something needs the user." :code="progressCode">
      <p class="text-body-medium text-on-surface-variant">Desktop only: try it in the playground's “Taskbar / dock” card.</p>
    </ComponentDemo>

    <ComponentDemo
      title="System Accent Color (Optional)"
      description="The color the user picked in Windows or macOS settings. Nothing uses it unless you do: pass it to dynamic color's setSeed() to build the app's palette from it."
      :code="accentCode"
    >
      <p class="text-body-medium text-on-surface-variant">
        Accent here: <code :class="code">{{ win.accentColor.value ?? 'null (a browser)' }}</code>. See
        <RouterLink to="/styles/palettes" class="text-primary underline">Palettes</RouterLink> for seeds.
      </p>
    </ComponentDemo>

    <ComponentDemo title="A Title Bar of Your Own" description="Everything MTitleBar uses is here, for a bar you draw yourself." :code="ownBarCode">
      <p class="text-body-medium text-on-surface-variant">Drag regions only work inside Electron.</p>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">State</h3>
    <PropsTable :props="refs" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Actions</h3>
    <PropsTable :props="actions" />

    <ComponentPager current="useElectronWindow" />
  </div>
</template>
