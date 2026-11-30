<script setup lang="ts">
import { MCard, MIcon } from '@m3ui-vue/m3ui-vue'
import { iconMap } from '@/nav/sections'

const components = [
  { name: 'MCard', description: 'A flexible surface for grouping content — elevated, filled, or outlined.' },
  { name: 'MChip', description: 'Compact elements for filters, input, or actions.' },
  { name: 'MBadge', description: 'A small numeric or dot indicator overlaid on another element.' },
  { name: 'MAvatar', description: 'A circular initials avatar.' },
  { name: 'MAvatarGroup', description: 'Overlapping avatars with presence dots and "+N", spreading out on hover.' },
  { name: 'MIcon', description: 'Renders a Material Symbols Outlined glyph by name.' },
  { name: 'MDivider', description: 'A thin separator line, horizontal or vertical, with an optional label.' },
  { name: 'MStatCard', description: 'A compact metric card with a trend indicator and loading skeleton.' },
  { name: 'MSparkline', description: 'A small line, area or bar trend chart for next to a number, with no chart library.' },
  { name: 'MAnimatedNumber', description: 'A number whose digits roll to their new value on a spring, formatted for your locale.' },
  { name: 'MCountdown', description: 'A countdown to a date with rolling digits, in boxes or inline, with unit names in your language.' },
  { name: 'MTypewriter', description: 'Text that types itself out and cycles through phrases behind a blinking caret.' },
  { name: 'MMeterGroup', description: 'Several values sharing one bar with a legend, like a phone\'s storage screen.' },
  { name: 'MCalendarHeatmap', description: 'Activity per day as a grid of weeks tinted by how much happened, like a contributions graph.' },
  { name: 'MTimeline', description: 'An event timeline, vertical or horizontal, with icon dots, dates and custom content.' },
  { name: 'MTrackingTimeline', description: 'An order\'s progress: stages, arrival time, delayed and canceled states.' },
  { name: 'MSkeleton', description: 'A loading placeholder shape with pulse or wave animation.' },
  { name: 'MEmptyState', description: 'A placeholder for empty views with optional action buttons.' },
  { name: 'MResult', description: 'Pre-built result screens for success, errors, and HTTP status codes.' },
  { name: 'MTree', description: 'A hierarchical tree view with expand/collapse and selection.' },
  { name: 'MList', description: 'A list container with rich rows and optional section headers.' },
  { name: 'MVirtualList', description: 'An MList that renders only the rows on screen, for thousands of items, with load-more.' },
  { name: 'MEmoji', description: 'Renders a single emoji character at a fixed size.' },
  { name: 'MEmojiButton', description: 'A single emoji button that cycles a random pool on hover.' },
  { name: 'MEmojiSelector', description: 'An emoji picker with recent emoji, skin tones and search by name in your language.' },
  { name: 'MReactions', description: 'Emoji reaction chips with counts, quick reactions and the emoji picker.' },
  { name: 'MCarousel', description: 'The M3 carousel: multi-browse, uncontained, hero and full-screen layouts, with items that resize as you scroll.' },
  { name: 'MSimpleCarousel', description: 'A scroll-snap image carousel with fixed-width hero, multi-browse, and uncontained layouts.' },
  { name: 'MLightbox', description: 'Beta. A full-screen image viewer with swipe, zoom and drag to close, that finds your images by itself.' },
  { name: 'MBeforeAfter', description: 'Two images or any two pieces of content split by a draggable handle.' },
  { name: 'MOrderTicket', description: 'Kitchen ticket with an aging timer, modifiers and lines you tick off.' },
  { name: 'MReceipt', description: 'Thermal-printer style receipt with discounts, taxes, change and print().' },
  { name: 'MTicket', description: 'Boarding pass or event ticket with a perforated tear-off stub.' },
  { name: 'MCertificate', description: 'Printable certificate or diploma with signatures and a seal, scaled to any width.' },
  { name: 'MChatBubble', description: 'A chat message bubble with sender, avatar, and read status.' },
  { name: 'MCommentThread', description: 'Comments with nested replies, reactions, mentions, edit and delete.' },
  { name: 'MRelativeTime', description: 'A self-updating "5 minutes ago"-style relative timestamp.' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">Data Display</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Components for presenting content, status indicators, and visual elements.
    </p>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <router-link
        v-for="c in components"
        :key="c.name"
        :to="`/components/data-display/${c.name.toLowerCase()}`"
        class="no-underline"
      >
        <MCard clickable class="flex h-full flex-col gap-2 p-4">
          <div class="flex items-center gap-2">
            <MIcon :name="iconMap[c.name] ?? 'code'" :size="22" class="text-primary" />
            <span class="text-title-medium font-medium">{{ c.name }}</span>
          </div>
          <p class="text-body-small text-on-surface-variant">{{ c.description }}</p>
        </MCard>
      </router-link>
    </div>
  </div>
</template>
