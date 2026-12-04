<script setup lang="ts">
import { MAvatar } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'

const avatarProps: PropDef[] = [
  { name: 'name', type: 'string', description: 'Full name — initials are extracted automatically (first + last). Takes priority over fallback' },
  { name: 'fallback', type: 'string', description: "Custom text shown when name is not provided (e.g. 'AJ'). Falls back to '?' if neither is set" },
  { name: 'size', type: 'number', default: '40', description: 'Avatar size in px — also scales the font size proportionally (40%)' },
  { name: 'src', type: 'string', description: 'Photo URL. Shown instead of the initials; if it fails to load, the icon or initials show instead' },
  { name: 'alt', type: 'string', description: 'Alternative text for the photo. Defaults to name; an avatar without either is decoration' },
  { name: 'icon', type: 'string', description: 'Material Symbol shown instead of the initials (person, group…), when there is no photo' },
]

// A generated portrait (the docs ship no photos): a soft gradient with a head-and-shoulders silhouette
const photo = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f6c28b'/><stop offset='1' stop-color='#d9735a'/></linearGradient></defs><rect width='80' height='80' fill='url(#g)'/><circle cx='40' cy='32' r='14' fill='#5b3426'/><path d='M14 80c2-16 13-24 26-24s24 8 26 24z' fill='#2f4858'/></svg>`)}`
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MAvatar</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A circular avatar: a photo, an icon, or the initials of a name. A photo that fails to load falls back to the
      icon or the initials.
    </p>

    <ComponentDemo
      title="Avatars"
      description="Initials extracted from the name prop. Supports different sizes."
      :code="`<template>
  <MAvatar name=&quot;Alice Brown&quot; />
  <MAvatar name=&quot;Carlos Diaz&quot; :size=&quot;48&quot; />
  <MAvatar name=&quot;Eva&quot; :size=&quot;56&quot; />
  <MAvatar name=&quot;Gabriel Hernandez&quot; :size=&quot;64&quot; />
</template>`"
    >
      <MAvatar name="Alice Brown" />
      <MAvatar name="Carlos Diaz" :size="48" />
      <MAvatar name="Eva" :size="56" />
      <MAvatar name="Gabriel Hernandez" :size="64" />
    </ComponentDemo>

    <ComponentDemo
      title="Photo and icon"
      description="src shows a photo (alt defaults to the name). If the URL is broken, the avatar falls back to the icon or the initials instead of a broken image. icon shows a Material Symbol; the default slot takes anything else, clipped to the circle. MListItem and MChatBubble take avatarSrc."
      :code="`<template>
  <MAvatar name=&quot;Ada Lovelace&quot; src=&quot;/photos/ada.jpg&quot; />
  <MAvatar name=&quot;Ada Lovelace&quot; src=&quot;/does-not-exist.jpg&quot; />  &lt;!-- falls back to AL --&gt;
  <MAvatar icon=&quot;person&quot; />
  <MAvatar icon=&quot;group&quot; :size=&quot;56&quot; />
</template>`"
    >
      <MAvatar name="Ada Lovelace" :src="photo" />
      <MAvatar name="Ada Lovelace" src="/does-not-exist.jpg" />
      <MAvatar icon="person" />
      <MAvatar icon="group" :size="56" />
    </ComponentDemo>

    <ComponentDemo
      title="Fallback"
      description="Use the fallback prop for custom initials when no name is available."
      :code="`<template>
  <MAvatar fallback=&quot;FM&quot; />
  <MAvatar fallback=&quot;AJ&quot; :size=&quot;48&quot; />
  <MAvatar :size=&quot;56&quot; />  &lt;!-- shows ? --&gt;
  <MAvatar name=&quot;Alice Brown&quot; fallback=&quot;XX&quot; :size=&quot;56&quot; />  &lt;!-- name wins --&gt;
</template>`"
    >
      <MAvatar fallback="FM" />
      <MAvatar fallback="AJ" :size="48" />
      <MAvatar :size="56" />
      <MAvatar name="Alice Brown" fallback="XX" :size="56" />
    </ComponentDemo>

    <ComponentDemo
      title="Avatar Stack"
      description="Overlap avatars with negative spacing for group displays."
      :code="`<template>
  <div class=&quot;flex -space-x-3&quot;>
    <MAvatar name=&quot;Alice Brown&quot; :size=&quot;44&quot; />
    <MAvatar name=&quot;Carlos Diaz&quot; :size=&quot;44&quot; />
    <MAvatar name=&quot;Eva Flores&quot; :size=&quot;44&quot; />
    <span class=&quot;...&quot;>+5</span>
  </div>
</template>`"
    >
      <div class="flex -space-x-3">
        <MAvatar name="Alice Brown" :size="44" />
        <MAvatar name="Carlos Diaz" :size="44" />
        <MAvatar name="Eva Flores" :size="44" />
        <MAvatar name="Gabriel H" :size="44" />
        <span class="flex h-11 w-11 items-center justify-center rounded-full border-2 border-surface bg-surface-container-high text-label-medium text-on-surface-variant">
          +5
        </span>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="avatarProps" />

    <ComponentPager current="MAvatar" />
  </div>
</template>
