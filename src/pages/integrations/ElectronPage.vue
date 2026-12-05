<script setup lang="ts">
import { MCard, MIcon } from '@m3ui-vue/m3ui-vue'
import { MCodeEditor } from '@m3ui-vue/m3ui-vue/code-editor'
import PropsTable from '@/components/PropsTable.vue'
import type { PropDef } from '@/components/PropsTable.vue'

const code = 'rounded bg-surface-container-high px-1.5 py-0.5 text-primary'

const installCode = `pnpm add @m3ui-vue/electron @m3ui-vue/m3ui-vue
pnpm add -D electron`

const mainCode = `// src/main/index.ts
import { join } from 'node:path'
import { app, BrowserWindow } from 'electron'
import { m3WindowOptions, setupM3Window, type M3WindowOptions } from '@m3ui-vue/electron/main'

// The same options go to both calls
const m3: M3WindowOptions = {
  controls: 'native',   // or 'custom'
  rememberBounds: true, // reopen at the size, position and maximized state it closed with
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,          // used on the first launch; the remembered size wins after that
    height: 720,
    show: false,
    ...m3WindowOptions(m3), // spread AFTER width/height
    webPreferences: { preload: join(import.meta.dirname, '../preload/index.mjs') },
  })
  setupM3Window(win, m3)
  win.once('ready-to-show', () => win.show())
  win.loadURL(process.env.ELECTRON_RENDERER_URL ?? \`file://\${join(import.meta.dirname, '../renderer/index.html')}\`)
}

app.whenReady().then(createWindow)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })`

const preloadCode = `// src/preload/index.ts
import { exposeM3UI } from '@m3ui-vue/electron/preload'

exposeM3UI() // window.m3ui, through contextBridge when contextIsolation is on (the default)`

const preloadOwnCode = `// Already exposing an API of your own? Put the bridge inside it, under the same key
import { contextBridge } from 'electron'
import { createM3Bridge } from '@m3ui-vue/electron/preload'

contextBridge.exposeInMainWorld('m3ui', createM3Bridge())
contextBridge.exposeInMainWorld('api', { /* yours */ })`

const rendererCode = `// src/renderer/main.ts
import { createApp } from 'vue'
import { createM3UI } from '@m3ui-vue/m3ui-vue'
import '@m3ui-vue/m3ui-vue/styles'
import '@m3ui-vue/electron/styles'
import './main.css' // tailwindcss + theme + palettes, as in Setup
import App from './App.vue'

createApp(App).use(createM3UI({ palette: 'teal' })).mount('#app')`

const cssCode = `/* main.css: let the window fill the page, the bar on top and your content below */
html, body, #app { height: 100%; margin: 0; overflow: hidden; }`

const appCode = `<script setup lang="ts">
import { MTitleBar } from '@m3ui-vue/electron'
import icon from './assets/icon.png'
<\/script>

<template>
  <div class="flex h-full flex-col bg-surface text-on-surface">
    <MTitleBar title="Notes" :icon="icon" color="surface-container" />
    <main class="min-h-0 flex-1 overflow-auto">…</main>
  </div>
</template>`

const windowOptions: PropDef[] = [
  { name: 'controls', type: "'native' | 'custom'", default: "'native'", description: "native: the system's buttons (Windows 11 snap layouts, macOS traffic lights, the Linux desktop's), recolored from your theme. custom: a frameless window and MTitleBar draws M3 buttons or traffic lights" },
  { name: 'titleBarHeight', type: 'number', default: '40', description: 'Height of the bar and of the native buttons, in px' },
  { name: 'overlay', type: '{ color?, symbolColor? }', default: 'M3 baseline light', description: "The native buttons' colors before the page loads (MTitleBar sends the theme's as soon as it mounts). Match your first paint to avoid a flash" },
  { name: 'rememberBounds', type: 'boolean | string', default: 'false', description: "Reopen with the size, position and maximized state the window closed with (a JSON file in userData). A string names the file, for apps with several windows. If the saved spot is on a monitor that's gone, only the size is kept" },
  { name: 'externalLinks', type: 'boolean', default: 'true', description: 'http(s) and mailto links that would open a new window (target="_blank", window.open) or leave your origin open in the system browser instead' },
]

const pieces = [
  { name: 'MTitleBar', icon: 'web_asset', to: '/integrations/electron/mtitlebar', description: 'The title bar: app icon, menus (in the bar, below, compact or on Alt), your content and the window buttons, themed live.' },
  { name: 'useElectronWindow', icon: 'function', to: '/integrations/electron/useelectronwindow', description: 'The window from Vue: its state, taskbar progress, badges, attention, the system accent color.' },
]

const support: PropDef[] = [
  { name: 'Native buttons recolored', type: 'Windows, Linux', description: "macOS's traffic lights have fixed colors (they're positioned in the bar's middle instead)" },
  { name: 'Native theme', type: 'all', description: 'Dialogs, context menus, scrollbars; on macOS the frame too' },
  { name: 'Accent color', type: 'Windows, macOS', description: 'null on Linux (no API for it). Changes are live on Windows' },
  { name: 'Taskbar progress', type: 'Windows, macOS, Linux (Unity launchers)', description: "'indeterminate' animates on Windows; elsewhere it shows as a full bar" },
  { name: 'Badge', type: 'macOS, Linux (Unity launchers)', description: 'On Windows use an overlay icon of your own (win.setOverlayIcon in main)' },
  { name: 'Attention', type: 'all', description: 'Flashes the taskbar button until focused (Windows, Linux); bounces the dock once (macOS). Does nothing if the window has focus' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">Electron: setup</h1>
    <p class="mb-6 text-body-large text-on-surface-variant">
      Make a desktop app with M3UI Vue that looks native: an M3 title bar with your icon, menus and the window's
      buttons, whose colors follow your theme and palette live, plus the desktop details users expect (remembered
      window size, links in the browser, taskbar progress and badges, the system's theme in dialogs).
    </p>

    <MCard class="mb-8 flex items-start gap-3 p-4">
      <MIcon name="info" :size="22" class="mt-0.5 shrink-0 text-primary" />
      <p class="text-body-medium text-on-surface">
        Needs <strong>Electron 33</strong> or later and <strong>@m3ui-vue/m3ui-vue 1.13.0</strong>. The package's
        source and a playground app (<code :class="code">pnpm dev</code> and <code :class="code">pnpm dev:custom</code>)
        live in <a href="https://github.com/m3ui-vue/m3ui-vue-electron" class="text-primary underline">m3ui-vue/m3ui-vue-electron</a>.
        Any Electron setup works; the examples use <a href="https://electron-vite.org" class="text-primary underline">electron-vite</a>'s folders.
      </p>
    </MCard>

    <h2 class="mb-4 text-headline-small font-medium">Install</h2>
    <MCodeEditor :model-value="installCode" language="javascript" :readonly="true" :line-numbers="false" min-height="50px" max-height="100px" class="mb-6" />
    <p class="mb-6 text-body-medium text-on-surface-variant">
      An Electron app runs in three places, and the package has one entry for each:
      <code :class="code">@m3ui-vue/electron/main</code> (the main process: the window),
      <code :class="code">@m3ui-vue/electron/preload</code> (the bridge between the two) and
      <code :class="code">@m3ui-vue/electron</code> (your Vue app: MTitleBar and <code :class="code">useElectronWindow()</code>).
      All three are needed.
    </p>

    <h2 class="mb-4 text-headline-small font-medium">1. Main process</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      <code :class="code">m3WindowOptions()</code> gives the <code :class="code">BrowserWindow</code> options for the
      mode you pick; <code :class="code">setupM3Window()</code> connects that window to the title bar. Pass both the same options.
    </p>
    <MCodeEditor :model-value="mainCode" language="typescript" :readonly="true" :line-numbers="false" min-height="50px" max-height="600px" class="mb-4" />
    <PropsTable :props="windowOptions" class="mb-4" />
    <p class="mb-10 text-body-medium text-on-surface-variant">
      <strong>native or custom?</strong> Native is the default and the better choice on Windows (snap layouts on
      hovering maximize) and macOS (real traffic lights). Custom draws every pixel itself: the same M3 look on every
      system, a choice of buttons and their side, or controls of your own.
    </p>

    <h2 class="mb-4 text-headline-small font-medium">2. Preload</h2>
    <MCodeEditor :model-value="preloadCode" language="typescript" :readonly="true" :line-numbers="false" min-height="50px" max-height="150px" class="mb-3" />
    <MCodeEditor :model-value="preloadOwnCode" language="typescript" :readonly="true" :line-numbers="false" min-height="50px" max-height="200px" class="mb-3" />
    <p class="mb-10 text-body-medium text-on-surface-variant">
      With <code :class="code">sandbox: true</code> (Electron's default for preloads) a preload can't import packages:
      bundle it (electron-vite does when the preload is ESM or you set <code :class="code">sandbox: false</code>), or
      build it with your bundler. Without the bridge the renderer still works, as a plain web page.
    </p>

    <h2 class="mb-4 text-headline-small font-medium">3. Renderer</h2>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Set the library up as in <RouterLink to="/getting-started/setup" class="text-primary underline">Setup</RouterLink>,
      plus the package's stylesheet:
    </p>
    <MCodeEditor :model-value="rendererCode" language="typescript" :readonly="true" :line-numbers="false" min-height="50px" max-height="300px" class="mb-3" />
    <MCodeEditor :model-value="cssCode" language="css" :readonly="true" :line-numbers="false" min-height="50px" max-height="100px" class="mb-3" />
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Then put <RouterLink to="/integrations/electron/mtitlebar" class="text-primary underline">MTitleBar</RouterLink> at the top of your app:
    </p>
    <MCodeEditor :model-value="appCode" language="html" :readonly="true" :line-numbers="false" min-height="50px" max-height="300px" class="mb-10" />

    <h2 class="mb-4 text-headline-small font-medium">What's in it</h2>
    <div class="mb-10 grid gap-3 sm:grid-cols-2">
      <RouterLink v-for="p in pieces" :key="p.to" :to="p.to" class="flex flex-col gap-1 rounded-xl border border-outline-variant p-4 transition-colors hover:bg-surface-container">
        <span class="flex items-center gap-2 text-title-medium"><MIcon :name="p.icon" :size="20" class="text-primary" />{{ p.name }}</span>
        <span class="text-body-medium text-on-surface-variant">{{ p.description }}</span>
      </RouterLink>
    </div>

    <h2 class="mb-4 text-headline-small font-medium">Platform support</h2>
    <PropsTable :props="support" class="mb-4" />
  </div>
</template>
