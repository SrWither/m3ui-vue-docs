<script setup lang="ts">
import { ref } from 'vue'
import { MList, MListItem, MListSubheader, MListGroup, MCard, MSwitch, MIconButton } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import SlotsTable from '@/components/SlotsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { SlotDef } from '@/components/SlotsTable.vue'

const notify = ref(true)

const listProps: PropDef[] = [
  { name: 'dense', type: 'boolean', default: 'false', description: 'Compact vertical padding on child items' },
  { name: 'dividers', type: "boolean | 'inset'", default: 'false', description: "Show separators between items — 'inset' aligns the line past a leading icon/avatar" },
  { name: 'nav', type: 'boolean', default: 'false', description: 'Navigation variant with rounded (pill) active items, ideal for drawers' },
  { name: 'segmented', type: 'boolean', default: 'false', description: 'Segmented style — each item gets its own background, 2px apart, with rounded outer corners on the first and last item of each run' },
  { name: 'selectable', type: 'boolean', default: 'false', description: 'Enable single-item selection — items compare their value prop against selected. The list becomes a listbox of options for the keyboard and screen readers: one Tab stop, the arrows, Home and End move between items, Enter and Space select' },
  { name: 'selected', type: 'string | number | null', description: 'Currently selected item value (v-model:selected)' },
  { name: 'lines', type: '1 | 2 | 3', description: "Default line count for child items that don't set their own lines prop" },
  { name: 'multiSelect', type: 'boolean', default: 'false', description: "Multi-selection with M3's selection mode: a long press on an item (or a tap on its leading avatar or icon) starts it, then taps check and uncheck items, and a long press dragged across items checks them all. Unchecking the last item or Escape leaves it. Space checks the focused item from the keyboard. Items need a value" },
  { name: 'checked', type: '(string | number)[]', description: "With multiSelect: the checked items' values (v-model:checked)" },
  { name: 'selectionMode', type: 'boolean', description: 'With multiSelect: whether the list is selecting (v-model:selection-mode). Leave it unset and the list manages it; bind it to show a selection toolbar, or set it true to keep the list selecting' },
]

const listEvents: EventDef[] = [
  { name: 'update:selected', payload: 'string | number | null', description: 'Fires when a selectable item is clicked (via v-model:selected)' },
  { name: 'update:checked', payload: '(string | number)[]', description: "With multiSelect: the checked items' values" },
  { name: 'update:selectionMode', payload: 'boolean', description: 'With multiSelect: entering or leaving selection mode' },
]

const listSlots: SlotDef[] = [
  { name: '#default', description: 'MListItem / MListSubheader / MListGroup children' },
]

const listItemProps: PropDef[] = [
  { name: 'title', type: 'string', description: 'Primary text (headline)' },
  { name: 'overline', type: 'string', description: 'Small label above the title' },
  { name: 'subtitle', type: 'string', description: 'Secondary text (line 2)' },
  { name: 'description', type: 'string', description: 'Tertiary text (line 3)' },
  { name: 'lines', type: '1 | 2 | 3', description: 'Number of text lines — auto-detected from which text props/parent MList lines are set when omitted' },
  { name: 'icon', type: 'string', description: 'Leading Material Symbol icon' },
  { name: 'leading', type: "'icon' | 'avatar' | 'checkbox' | 'radio' | 'image' | 'icon-container'", description: "Leading element type — auto-resolves to 'icon'/'avatar'/'image' from icon/avatarName/image when omitted" },
  { name: 'avatarName', type: 'string', description: "Name for the avatar (when leading='avatar')" },
  { name: 'avatarSrc', type: 'string', description: "Photo for the avatar (when leading='avatar'); the initials of avatarName show while it's missing or broken" },
  { name: 'image', type: 'string', description: "Image URL (when leading='image')" },
  { name: 'iconContainerColor', type: "'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning'", default: "'primary'", description: "Icon container background color (when leading='icon-container')" },
  { name: 'trailingIcon', type: 'string', description: 'Trailing icon name' },
  { name: 'trailingText', type: 'string', description: 'Trailing text label' },
  { name: 'trailing', type: "'icon' | 'text' | 'switch' | 'checkbox'", description: 'Trailing element type — auto-resolves from trailingIcon/trailingText when omitted' },
  { name: 'trailingValue', type: 'boolean', description: 'Value for a trailing switch/checkbox (v-model:trailingValue)' },
  { name: 'value', type: 'string | number', description: 'Selection value — compared against the parent MList selected prop' },
  { name: 'active', type: 'boolean', default: 'false', description: 'Force the active/highlighted state regardless of parent list selection' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disabled state (38% opacity, blocks interaction)' },
  { name: 'clickable', type: 'boolean', description: 'Force interactive styling/behavior (auto-true when href, to, @click, selectable, or expandable apply). A clickable item that isn\'t a link is a button inside its list item: focusable, Enter and Space click it' },
  { name: 'href', type: 'string', description: 'Link URL — renders the item as an <a>' },
  { name: 'to', type: 'string | object', description: 'Vue Router destination — renders the item as a router-link' },
  { name: 'expandable', type: 'boolean', default: 'false', description: 'Show an expand/collapse chevron revealing the #children slot' },
  { name: 'expanded', type: 'boolean', description: 'Control the expanded state (v-model:expanded) — otherwise managed internally' },
  { name: 'indent', type: 'number | string', default: '32px', description: 'Indent of the expanded #children: px, or any CSS length. Narrow it on small screens' },
]

const listItemEvents: EventDef[] = [
  { name: 'click', payload: 'MouseEvent', description: 'Fires on any click, including on an expandable item (right before it toggles)' },
  { name: 'update:trailingValue', payload: 'boolean', description: "Fires when a trailing switch/checkbox is toggled (trailing='switch' | 'checkbox')" },
  { name: 'update:expanded', payload: 'boolean', description: 'Fires when an expandable item is toggled open/closed' },
]

const listItemSlots: SlotDef[] = [
  { name: '#default', description: 'Custom content replacing the title/subtitle/description text block' },
  { name: '#overline', description: 'Custom overline content, replacing the overline prop' },
  { name: '#leading', scope: '{ checked, selecting }', description: 'Custom leading element, replacing the icon/avatar/image/icon-container. In a multiSelect list, checked and selecting let it show its own checked look (the built-in leading elements turn into a check), and a tap on it starts selecting' },
  { name: '#trailing', description: 'Custom trailing element, replacing the icon/text/switch/checkbox. On an expandable item it sits before the expand icon, and its controls don\'t open or close the item. Pressing a control inside a row (here or in #leading) lights up only the control, not the row' },
  { name: '#children', description: 'Nested content revealed when expandable is set and the item is expanded' },
]

const listSubheaderProps: PropDef[] = [
  { name: 'inset', type: 'boolean', default: 'false', description: 'Align with items that have a leading icon (adds left padding)' },
]

const listGroupProps: PropDef[] = [
  { name: 'title', type: 'string', description: 'Heading above the group, styled like MListSubheader; also names the group for assistive technology' },
  { name: 'inset', type: 'boolean', default: 'false', description: 'Align the title with items that have a leading icon' },
]

const listGroupSlots: SlotDef[] = [
  { name: '#default', description: 'MListItem children. In a segmented list they form a rounded run of their own' },
  { name: '#title', description: 'Custom title content, replacing the title prop' },
]

const listSubheaderSlots: SlotDef[] = [
  { name: '#default', description: 'Subheader text/content' },
]

const listSelected = ref<string | number | null>('inbox')
// Multi-select demo
const photos = [
  { id: 'p1', name: 'Beach sunset', size: '4.2 MB', who: 'Ana' },
  { id: 'p2', name: 'Mountain trail', size: '3.1 MB', who: 'Luis' },
  { id: 'p3', name: 'City at night', size: '5.6 MB', who: 'Marta' },
  { id: 'p4', name: 'Forest lake', size: '2.8 MB', who: 'Sofía' },
  { id: 'p5', name: 'Desert road', size: '3.9 MB', who: 'Pablo' },
]
const checkedPhotos = ref<(string | number)[]>([])
const selectingPhotos = ref(false)
const openedPhoto = ref('')
const darkMode = ref(false)
const notifications = ref(true)
const autoUpdate = ref(false)
const segSelected = ref<string | number | null>('display')
const cutout = ref(true)
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MList</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A vertical list container (MList) with rich, flexible rows (MListItem) and optional section
      headers (MListSubheader) or groups (MListGroup) — one-line to three-line items, leading/trailing elements, selection,
      navigation, segmented, and expandable variants.
    </p>

    <ComponentDemo
      title="Basic List"
      description="Simple one-line and two-line list items with icons."
      :code="`<template>
  <MList>
    <MListItem title=&quot;Inbox&quot; icon=&quot;inbox&quot; trailing-text=&quot;24&quot; />
    <MListItem title=&quot;Starred&quot; icon=&quot;star&quot; />
    <MListItem title=&quot;Sent&quot; icon=&quot;send&quot; />
    <MListItem title=&quot;Drafts&quot; icon=&quot;drafts&quot; trailing-text=&quot;3&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList>
            <MListItem title="Inbox" icon="inbox" trailing-text="24" />
            <MListItem title="Starred" icon="star" />
            <MListItem title="Sent" icon="send" />
            <MListItem title="Drafts" icon="drafts" trailing-text="3" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Selection mode"
      description="multi-select: long-press an item (or tap its avatar) to start selecting, then tap to add or remove items. Long-press and drag across items to check them all at once. With a mouse, hold the button down. A tap opens an item until you're selecting; Space checks one from the keyboard, Escape clears."
      :code="`<MList v-model:checked=&quot;checked&quot; v-model:selection-mode=&quot;selecting&quot; multi-select>
  <MListItem
    v-for=&quot;p in photos&quot;
    :key=&quot;p.id&quot;
    :value=&quot;p.id&quot;
    :title=&quot;p.name&quot;
    :subtitle=&quot;p.size&quot;
    :avatar-name=&quot;p.who&quot;
    @click=&quot;open(p)&quot;
  />
</MList>`"
    >
      <MCard variant="outlined" class="w-full max-w-md overflow-hidden">
        <div class="flex h-14 items-center gap-2 px-2 transition-colors" :class="selectingPhotos ? 'bg-secondary-container text-on-secondary-container' : ''">
          <template v-if="selectingPhotos">
            <MIconButton icon="close" label="Clear" @click="checkedPhotos = []; selectingPhotos = false" />
            <span class="flex-1 text-title-medium">{{ checkedPhotos.length }} selected</span>
            <MIconButton icon="share" label="Share" />
            <MIconButton icon="delete" label="Delete" />
          </template>
          <span v-else class="px-2 text-title-medium">{{ openedPhoto ? `Opened: ${openedPhoto}` : 'Photos' }}</span>
        </div>
        <MList v-model:checked="checkedPhotos" v-model:selection-mode="selectingPhotos" multi-select class="select-none">
          <MListItem
            v-for="p in photos"
            :key="p.id"
            :value="p.id"
            :title="p.name"
            :subtitle="p.size"
            :avatar-name="p.who"
            @click="openedPhoto = p.name"
          />
        </MList>
      </MCard>
    </ComponentDemo>

    <ComponentDemo
      title="Two-Line Items"
      description="Items with title and subtitle for additional context."
      :code="`<template>
  <MList :dividers=&quot;true&quot;>
    <MListItem title=&quot;Wi-Fi&quot; subtitle=&quot;Connected to HomeNetwork&quot; icon=&quot;wifi&quot; />
    <MListItem title=&quot;Bluetooth&quot; subtitle=&quot;Galaxy Buds Pro&quot; icon=&quot;bluetooth&quot; />
    <MListItem title=&quot;Mobile data&quot; subtitle=&quot;4G LTE&quot; icon=&quot;signal_cellular_alt&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList :dividers="true">
            <MListItem title="Wi-Fi" subtitle="Connected to HomeNetwork" icon="wifi" />
            <MListItem title="Bluetooth" subtitle="Galaxy Buds Pro" icon="bluetooth" />
            <MListItem title="Mobile data" subtitle="4G LTE" icon="signal_cellular_alt" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Three-Line Items"
      description="Rich items with title, subtitle, and description."
      :code="`<template>
  <MList :dividers=&quot;'inset'&quot;>
    <MListItem
      title=&quot;Alice Brown&quot;
      subtitle=&quot;Project update&quot;
      description=&quot;Hey team, just pushed the latest changes to the staging branch. Let me know if you see any issues.&quot;
      leading=&quot;avatar&quot;
      avatar-name=&quot;Alice Brown&quot;
      trailing-text=&quot;3m&quot;
    />
    <MListItem
      title=&quot;Carlos Diaz&quot;
      subtitle=&quot;Design review&quot;
      description=&quot;I've uploaded the new mockups for the dashboard. The color scheme follows our M3 guidelines.&quot;
      leading=&quot;avatar&quot;
      avatar-name=&quot;Carlos Diaz&quot;
      trailing-text=&quot;1h&quot;
    />
  </MList>
</template>`"
    >
      <div class="w-full max-w-md">
        <MCard variant="outlined" class="overflow-hidden">
          <MList dividers="inset">
            <MListItem
              title="Alice Brown"
              subtitle="Project update"
              description="Hey team, just pushed the latest changes to the staging branch. Let me know if you see any issues."
              leading="avatar"
              avatar-name="Alice Brown"
              trailing-text="3m"
            />
            <MListItem
              title="Carlos Diaz"
              subtitle="Design review"
              description="I've uploaded the new mockups for the dashboard. The color scheme follows our M3 guidelines."
              leading="avatar"
              avatar-name="Carlos Diaz"
              trailing-text="1h"
            />
            <MListItem
              title="Eva Flores"
              subtitle="Sprint planning"
              description="Let's schedule a meeting this week to discuss the roadmap and prioritize the backlog items."
              leading="avatar"
              avatar-name="Eva Flores"
              trailing-text="2h"
            />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Overline"
      description="An overline label above the title — e.g. for a category or status tag."
      :code="`<template>
  <MList :dividers=&quot;true&quot;>
    <MListItem overline=&quot;URGENT&quot; title=&quot;Server outage&quot; subtitle=&quot;Production down since 10:42&quot; icon=&quot;error&quot; />
    <MListItem overline=&quot;RESOLVED&quot; title=&quot;Slow queries&quot; subtitle=&quot;Database index added&quot; icon=&quot;check_circle&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList :dividers="true">
            <MListItem overline="URGENT" title="Server outage" subtitle="Production down since 10:42" icon="error" />
            <MListItem overline="RESOLVED" title="Slow queries" subtitle="Database index added" icon="check_circle" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Icon Containers"
      description="Colored icon containers for settings-style lists."
      :code="`<template>
  <MList>
    <MListItem title=&quot;Account&quot; subtitle=&quot;Privacy, security, language&quot; icon=&quot;person&quot; leading=&quot;icon-container&quot; icon-container-color=&quot;primary&quot; trailing-icon=&quot;chevron_right&quot; />
    <MListItem title=&quot;Notifications&quot; subtitle=&quot;Alerts, sounds, vibration&quot; icon=&quot;notifications&quot; leading=&quot;icon-container&quot; icon-container-color=&quot;secondary&quot; trailing-icon=&quot;chevron_right&quot; />
    <MListItem title=&quot;Storage&quot; subtitle=&quot;12.4 GB used of 64 GB&quot; icon=&quot;storage&quot; leading=&quot;icon-container&quot; icon-container-color=&quot;tertiary&quot; trailing-icon=&quot;chevron_right&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList>
            <MListItem title="Account" subtitle="Privacy, security, language" icon="person" leading="icon-container" icon-container-color="primary" trailing-icon="chevron_right" />
            <MListItem title="Notifications" subtitle="Alerts, sounds, vibration" icon="notifications" leading="icon-container" icon-container-color="secondary" trailing-icon="chevron_right" />
            <MListItem title="Storage" subtitle="12.4 GB used of 64 GB" icon="storage" leading="icon-container" icon-container-color="tertiary" trailing-icon="chevron_right" />
            <MListItem title="Battery" subtitle="87% — About 14h left" icon="battery_5_bar" leading="icon-container" icon-container-color="success" trailing-icon="chevron_right" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="With Switches"
      description="Toggle settings using trailing switches."
      :code="`<template>
  <MList>
    <MListItem title=&quot;Dark Mode&quot; icon=&quot;dark_mode&quot; trailing=&quot;switch&quot; :trailing-value=&quot;darkMode&quot; @update:trailing-value=&quot;darkMode = $event&quot; />
    <MListItem title=&quot;Notifications&quot; icon=&quot;notifications&quot; trailing=&quot;switch&quot; :trailing-value=&quot;notifications&quot; @update:trailing-value=&quot;notifications = $event&quot; />
    <MListItem title=&quot;Auto-update&quot; icon=&quot;system_update&quot; trailing=&quot;switch&quot; :trailing-value=&quot;autoUpdate&quot; @update:trailing-value=&quot;autoUpdate = $event&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList>
            <MListItem title="Dark Mode" icon="dark_mode" trailing="switch" :trailing-value="darkMode" @update:trailing-value="darkMode = $event" />
            <MListItem title="Notifications" icon="notifications" trailing="switch" :trailing-value="notifications" @update:trailing-value="notifications = $event" />
            <MListItem title="Auto-update" icon="system_update" trailing="switch" :trailing-value="autoUpdate" @update:trailing-value="autoUpdate = $event" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Segmented and Expressive Shapes"
      description="Clickable items change shape as you interact, as in Material 3 Expressive: slightly rounder on hover, and rounder still while pressed, focused or selected. In a segmented list each item has its own background and the first and last of each group get round outer corners."
      :code="`<template>
  <MList segmented selectable :selected=&quot;selected&quot; @update:selected=&quot;selected = $event&quot;>
    <MListItem title=&quot;Display&quot; subtitle=&quot;Brightness, dark theme&quot; icon=&quot;brightness_6&quot; value=&quot;display&quot; />
    <MListItem title=&quot;Sound&quot; subtitle=&quot;Volume, do not disturb&quot; icon=&quot;volume_up&quot; value=&quot;sound&quot; />
    <MListItem title=&quot;Storage&quot; subtitle=&quot;38% used&quot; icon=&quot;storage&quot; value=&quot;storage&quot; />
    <MListSubheader>Privacy</MListSubheader>
    <MListItem title=&quot;Location&quot; subtitle=&quot;On for 4 apps&quot; icon=&quot;location_on&quot; value=&quot;location&quot; />
    <MListItem title=&quot;Permissions&quot; subtitle=&quot;Camera, microphone&quot; icon=&quot;shield&quot; value=&quot;permissions&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm rounded-xl bg-surface-container-low">
        <MList segmented selectable :selected="segSelected" @update:selected="segSelected = $event">
          <MListItem title="Display" subtitle="Brightness, dark theme" icon="brightness_6" value="display" />
          <MListItem title="Sound" subtitle="Volume, do not disturb" icon="volume_up" value="sound" />
          <MListItem title="Storage" subtitle="38% used" icon="storage" value="storage" />
          <MListSubheader>Privacy</MListSubheader>
          <MListItem title="Location" subtitle="On for 4 apps" icon="location_on" value="location" />
          <MListItem title="Permissions" subtitle="Camera, microphone" icon="shield" value="permissions" />
        </MList>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Settings Screen"
      description="A segmented list styled as a settings page. MListGroup splits it into separate rounded groups, set apart from each other, with an optional title."
      :code="`<template>
  <MList segmented>
    <MListItem title=&quot;Dynamic cutout&quot; subtitle=&quot;Show the island for notifications and system events&quot; trailing=&quot;switch&quot; :trailing-value=&quot;cutout&quot; @update:trailing-value=&quot;cutout = $event&quot; />
    <MListGroup>
      <MListItem title=&quot;Size &amp;amp; position&quot; subtitle=&quot;Island dimensions, position and live preview&quot; icon=&quot;tune&quot; trailing-icon=&quot;chevron_right&quot; clickable />
      <MListItem title=&quot;Appearance&quot; subtitle=&quot;Shadow, outline stroke and background colour&quot; icon=&quot;palette&quot; trailing-icon=&quot;chevron_right&quot; clickable />
      <MListItem title=&quot;Behaviour&quot; subtitle=&quot;How the expanded island collapses and dismisses&quot; icon=&quot;timer&quot; trailing-icon=&quot;chevron_right&quot; clickable />
      <MListItem title=&quot;Animations&quot; subtitle=&quot;Tune how fast the cutout animates&quot; icon=&quot;animation&quot; trailing-icon=&quot;chevron_right&quot; clickable />
    </MListGroup>
    <MListGroup title=&quot;Content&quot;>
      <MListItem title=&quot;Events&quot; subtitle=&quot;Pick an icon for each notification and system event&quot; icon=&quot;notifications&quot; trailing-icon=&quot;chevron_right&quot; clickable />
      <MListItem title=&quot;Dynamic tiles&quot; subtitle=&quot;Live tiles the cutout can show, like now-playing music&quot; icon=&quot;grid_view&quot; trailing-icon=&quot;chevron_right&quot; clickable />
    </MListGroup>
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm rounded-xl bg-surface-container-low">
        <MList segmented>
          <MListItem title="Dynamic cutout" subtitle="Show the island for notifications and system events" trailing="switch" :trailing-value="cutout" @update:trailing-value="cutout = $event" />
          <MListGroup>
            <MListItem title="Size &amp; position" subtitle="Island dimensions, position and live preview" icon="tune" trailing-icon="chevron_right" clickable />
            <MListItem title="Appearance" subtitle="Shadow, outline stroke and background colour" icon="palette" trailing-icon="chevron_right" clickable />
            <MListItem title="Behaviour" subtitle="How the expanded island collapses and dismisses" icon="timer" trailing-icon="chevron_right" clickable />
            <MListItem title="Animations" subtitle="Tune how fast the cutout animates" icon="animation" trailing-icon="chevron_right" clickable />
          </MListGroup>
          <MListGroup title="Content">
            <MListItem title="Events" subtitle="Pick an icon for each notification and system event" icon="notifications" trailing-icon="chevron_right" clickable />
            <MListItem title="Dynamic tiles" subtitle="Live tiles the cutout can show, like now-playing music" icon="grid_view" trailing-icon="chevron_right" clickable />
          </MListGroup>
        </MList>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Navigation List"
      description="Nav variant with rounded active items, ideal for drawers."
      :code="`<template>
  <MList :nav=&quot;true&quot; :selectable=&quot;true&quot; :selected=&quot;selected&quot; @update:selected=&quot;selected = $event&quot;>
    <MListItem title=&quot;Inbox&quot; icon=&quot;inbox&quot; value=&quot;inbox&quot; />
    <MListItem title=&quot;Starred&quot; icon=&quot;star&quot; value=&quot;starred&quot; />
    <MListItem title=&quot;Sent&quot; icon=&quot;send&quot; value=&quot;sent&quot; />
    <MListSubheader>Labels</MListSubheader>
    <MListItem title=&quot;Important&quot; icon=&quot;label_important&quot; value=&quot;important&quot; />
    <MListItem title=&quot;Work&quot; icon=&quot;label&quot; value=&quot;work&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-xs">
        <MCard variant="outlined" class="overflow-hidden">
          <MList :nav="true" :selectable="true" :selected="listSelected" @update:selected="listSelected = $event">
            <MListItem title="Inbox" icon="inbox" value="inbox" />
            <MListItem title="Starred" icon="star" value="starred" />
            <MListItem title="Sent" icon="send" value="sent" />
            <MListSubheader>Labels</MListSubheader>
            <MListItem title="Important" icon="label_important" value="important" />
            <MListItem title="Work" icon="label" value="work" />
          </MList>
        </MCard>
        <p v-if="listSelected" class="mt-2 text-body-medium text-on-surface-variant">
          Selected: {{ listSelected }}
        </p>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Dense & Sections"
      description="Compact list with subheaders dividing sections."
      :code="`<template>
  <MList :dense=&quot;true&quot; :dividers=&quot;true&quot;>
    <MListSubheader>Folders</MListSubheader>
    <MListItem title=&quot;Photos&quot; icon=&quot;photo_library&quot; trailing-text=&quot;245&quot; />
    <MListItem title=&quot;Documents&quot; icon=&quot;description&quot; trailing-text=&quot;18&quot; />
    <MListSubheader>Files</MListSubheader>
    <MListItem title=&quot;resume.pdf&quot; icon=&quot;picture_as_pdf&quot; trailing-text=&quot;2.4 MB&quot; />
    <MListItem title=&quot;notes.txt&quot; icon=&quot;text_snippet&quot; trailing-text=&quot;12 KB&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList :dense="true" :dividers="true">
            <MListSubheader>Folders</MListSubheader>
            <MListItem title="Photos" icon="photo_library" trailing-text="245" />
            <MListItem title="Documents" icon="description" trailing-text="18" />
            <MListItem title="Downloads" icon="download" trailing-text="7" />
            <MListSubheader>Files</MListSubheader>
            <MListItem title="resume.pdf" icon="picture_as_pdf" trailing-text="2.4 MB" />
            <MListItem title="notes.txt" icon="text_snippet" trailing-text="12 KB" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Disabled Items"
      description="Items can be individually disabled."
      :code="`<template>
  <MList>
    <MListItem title=&quot;Available&quot; icon=&quot;check_circle&quot; :clickable=&quot;true&quot; />
    <MListItem title=&quot;Unavailable&quot; icon=&quot;block&quot; :disabled=&quot;true&quot; />
    <MListItem title=&quot;Premium only&quot; icon=&quot;lock&quot; :disabled=&quot;true&quot; subtitle=&quot;Upgrade to unlock&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList>
            <MListItem title="Available" icon="check_circle" :clickable="true" />
            <MListItem title="Unavailable" icon="block" :disabled="true" />
            <MListItem title="Premium only" icon="lock" :disabled="true" subtitle="Upgrade to unlock" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Expandable Items"
      description="Collapsible children, similar to MNavigationDrawer sections."
      :code="`<template>
  <MList>
    <MListItem title=&quot;Inbox&quot; icon=&quot;inbox&quot; :expandable=&quot;true&quot;>
      <template #children>
        <MListItem title=&quot;Primary&quot; icon=&quot;label&quot; />
        <MListItem title=&quot;Social&quot; icon=&quot;group&quot; />
        <MListItem title=&quot;Promotions&quot; icon=&quot;local_offer&quot; />
      </template>
    </MListItem>
    <MListItem title=&quot;Sent&quot; icon=&quot;send&quot; />
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList>
            <MListItem title="Inbox" icon="inbox" :expandable="true">
              <template #children>
                <MListItem title="Primary" icon="label" />
                <MListItem title="Social" icon="group" />
                <MListItem title="Promotions" icon="local_offer" />
              </template>
            </MListItem>
            <MListItem title="Starred" icon="star" :expandable="true">
              <template #children>
                <MListItem title="Work" icon="work" />
                <MListItem title="Personal" icon="person" />
              </template>
            </MListItem>
            <MListItem title="Sent" icon="send" />
            <MListItem title="Trash" icon="delete" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Controls Inside Rows"
      description="A switch or button in #trailing has its own state layer: pressing it doesn't press the row. On an expandable item the switch doesn't open or close it, and indent narrows the children's indent for small screens."
      :code="`<template>
  <MList>
    <MListItem title=&quot;Wi-Fi&quot; icon=&quot;wifi&quot; clickable>
      <template #trailing>
        <MIconButton icon=&quot;settings&quot; label=&quot;Wi-Fi settings&quot; />
      </template>
    </MListItem>
    <MListItem title=&quot;Notifications&quot; icon=&quot;notifications&quot; expandable :indent=&quot;12&quot;>
      <template #trailing>
        <MSwitch v-model=&quot;notify&quot; />
      </template>
      <template #children>
        <MListItem title=&quot;Sounds&quot; icon=&quot;volume_up&quot; />
        <MListItem title=&quot;Badges&quot; icon=&quot;circle_notifications&quot; />
      </template>
    </MListItem>
  </MList>
</template>`"
    >
      <div class="w-full max-w-sm">
        <MCard variant="outlined" class="overflow-hidden">
          <MList>
            <MListItem title="Wi-Fi" subtitle="Home network" icon="wifi" clickable>
              <template #trailing>
                <MIconButton icon="settings" label="Wi-Fi settings" />
              </template>
            </MListItem>
            <MListItem title="Notifications" icon="notifications" expandable :indent="12">
              <template #trailing>
                <MSwitch v-model="notify" />
              </template>
              <template #children>
                <MListItem title="Sounds" icon="volume_up" clickable />
                <MListItem title="Badges" icon="circle_notifications" clickable />
              </template>
            </MListItem>
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Segmented"
      description="Each item has its own background and rounded corners, visually grouping them as separate segments."
      :code="`<MList :segmented=&quot;true&quot; :selectable=&quot;true&quot; v-model:selected=&quot;selected&quot;>
  <MListItem title=&quot;General&quot; icon=&quot;settings&quot; value=&quot;general&quot; />
  <MListItem title=&quot;Privacy&quot; icon=&quot;lock&quot; value=&quot;privacy&quot; />
</MList>`"
    >
      <div class="grid w-full gap-6 sm:grid-cols-2">
        <MCard class="p-0">
          <p class="px-4 pt-4 pb-1 text-title-small font-medium text-on-surface">Settings</p>
          <MList :segmented="true" :selectable="true" v-model:selected="listSelected">
            <MListItem title="General" subtitle="App preferences" icon="settings" value="general" />
            <MListItem title="Notifications" subtitle="Alerts and sounds" icon="notifications" value="notifications" />
            <MListItem title="Privacy" subtitle="Data and permissions" icon="lock" value="privacy" />
            <MListItem title="Storage" subtitle="Manage local data" icon="storage" value="storage" />
          </MList>
        </MCard>
        <MCard class="p-0">
          <p class="px-4 pt-4 pb-1 text-title-small font-medium text-on-surface">Account</p>
          <MList :segmented="true">
            <MListItem title="Profile" subtitle="fadel@example.com" icon="person" :clickable="true" trailing-icon="chevron_right" />
            <MListItem title="Security" subtitle="Password and 2FA" icon="shield" :clickable="true" trailing-icon="chevron_right" />
            <MListItem title="Sign out" icon="logout" :clickable="true" />
          </MList>
        </MCard>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">MList Props</h3>
    <PropsTable :props="listProps" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MList Events</h3>
    <EventsTable :events="listEvents" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MList Slots</h3>
    <SlotsTable :slots="listSlots" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MListItem Props</h3>
    <PropsTable :props="listItemProps" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MListItem Events</h3>
    <EventsTable :events="listItemEvents" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MListItem Slots</h3>
    <SlotsTable :slots="listItemSlots" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MListSubheader Props</h3>
    <PropsTable :props="listSubheaderProps" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MListSubheader Slots</h3>
    <SlotsTable :slots="listSubheaderSlots" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MListGroup Props</h3>
    <PropsTable :props="listGroupProps" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">MListGroup Slots</h3>
    <SlotsTable :slots="listGroupSlots" />

    <ComponentPager current="MList" />
  </div>
</template>
