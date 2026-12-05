import type { Component } from 'vue'

/**
 * Full-screen example apps. Each one lives in its own folder under src/examples/<id>/ and is
 * self-contained (its own components, state and README), so it can be read on GitHub on its
 * own. They render outside the docs layout (see `meta.fullscreen` in router.ts / App.vue).
 */
export interface ExampleApp {
  id: string
  title: string
  description: string
  icon: string
  /** Components it showcases, for the gallery card. */
  uses: string[]
  component: () => Promise<{ default: Component }>
}

export const SOURCE_BASE = 'https://github.com/m3ui-vue/m3ui-vue-docs/tree/main/src/examples'

export const examples: ExampleApp[] = [
  {
    id: 'desktop',
    title: 'Desktop',
    description:
      'A desktop environment in the browser: icons, a taskbar with a start menu and clock, and real apps in windows you can drag, snap to the edges, maximize and minimize.',
    icon: 'desktop_windows',
    uses: ['MWindow', 'MKanban', 'MCalendar', 'MSlider', 'MSegmentedButton', 'MShape', 'useTheme', 'useColorPalette'],
    component: () => import('./desktop/DesktopExample.vue'),
  },
  {
    id: 'clock',
    title: 'Clock',
    description:
      'Material 3 Expressive\'s classic showcase: alarms with repeat days and Undo, a world clock with Pixel-style dials, a timer on scroll wheels with a wavy progress ring, and a stopwatch whose shape turns and morphs. Rings with a chime made live. Phone first.',
    icon: 'alarm',
    uses: ['MScaffold', 'MShape', 'MScrollField', 'MCircleProgressBar', 'MToggleButton', 'MButtonGroup', 'MTimePickerModal', 'MShortNavigationBar', 'useUndo'],
    component: () => import('./clock/ClockExample.vue'),
  },
  {
    id: 'chat',
    title: 'Chat',
    description:
      'A messaging app: chats with unread counts and search, conversations with photos and voice notes, and contacts that read, type and record audio back. Phone-first, side by side on wide screens.',
    icon: 'forum',
    uses: ['MListDetail', 'MChatBubble', 'MEmojiSelector', 'MLightbox', 'MMenu', 'MRelativeTime', 'MChip', 'useToast'],
    component: () => import('./chat/ChatExample.vue'),
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description:
      'Store analytics: key numbers with trends, revenue over time against the previous period, sales by channel and country, and full order and customer tables with search, sorting, selection and CSV export. Ctrl+K opens a command palette.',
    icon: 'monitoring',
    uses: ['MChart', 'MDataTable', 'MStatCard', 'MNavigationSuite', 'MDateRangePicker', 'MCommandPalette', 'MExportButton', 'MSegmentedButton'],
    component: () => import('./dashboard/DashboardExample.vue'),
  },
  {
    id: 'music',
    title: 'Music',
    description:
      'A music streaming app whose songs really play, generated live with the Web Audio API: home shelves, search, albums, artists, your library and playlists, a queue you reorder by dragging, and a full-screen player with a visualizer.',
    icon: 'headphones',
    uses: ['MShortNavigationBar', 'MSeekBar', 'MSlider', 'MDragDropList', 'MBottomSheet', 'MContextMenu', 'MMenu', 'MList', 'MChip', 'MDialog', 'MEmptyState', 'useToast'],
    component: () => import('./music/MusicExample.vue'),
  },
  {
    id: 'mail',
    title: 'Mail',
    description:
      'An email client: folders, labels and search, conversations with attachments, bulk actions with undo, snooze, swipe to archive and pull to refresh on phones, a rich-text composer with scheduled send, contacts that write back, and Gmail-style keyboard shortcuts.',
    icon: 'mail',
    uses: ['MRichTextEditor', 'MNavigationDrawer', 'MPullToRefresh', 'MMultiAutocomplete', 'MSplitButton', 'MDatePicker', 'MTimePicker', 'MLightbox', 'MKbd', 'useToast'],
    component: () => import('./mail/MailExample.vue'),
  },
  {
    id: 'forge',
    title: 'Forge',
    description:
      'A code hosting site that browses the real source of these examples: a file tree beside the code, rendered READMEs, edits you commit or propose as pull requests with a diff, issues with labels and comments, a merge box, and CI runs with live logs in a terminal.',
    icon: 'deployed_code',
    uses: ['MTree', 'MCodeEditor', 'MMarkdown', 'MSplitter', 'MTabs', 'MTimeline', 'MTerminal', 'MJsonViewer', 'MSpotlightSearch', 'MMultiSelect', 'MSplitButton', 'MCopyButton'],
    component: () => import('./forge/ForgeExample.vue'),
  },
  {
    id: 'feed',
    title: 'Plaza',
    description:
      'A social feed: a timeline that refreshes when you pull and loads more as you scroll, stories, posts with photos and polls, likes with a double tap, an endless photo wall, profiles, replies, notifications and a composer with a character ring.',
    icon: 'forum',
    uses: ['MInfiniteScroll', 'MPullToRefresh', 'MMasonry', 'MNavigationSuite', 'MCircleProgressBar', 'MProgressBar', 'MToggleButton', 'MSkeleton', 'MLightbox', 'MEmojiButton', 'MTabs', 'useToast'],
    component: () => import('./feed/PlazaExample.vue'),
  },
  {
    id: 'travel',
    title: 'Travel',
    description:
      'A travel app for finding places and planning trips: full-screen stories, a hero carousel and rows of destinations to swipe through, destination pages, a trip planner with dates and interests, a day-by-day itinerary, and a boarding pass you check in to.',
    icon: 'travel_explore',
    uses: ['MCarousel', 'MSearchBar', 'MTopAppBar', 'MNavigationBar', 'MNavigationRail', 'MFabMenu', 'MScheduler', 'MDateRangePickerModal', 'MTagInput', 'MPinInput', 'MTour', 'MConfirmDialog'],
    component: () => import('./travel/TravelExample.vue'),
  },
  {
    id: 'photo',
    title: 'Photo editor',
    description:
      'A photo editor with a menu bar, right-click menus and toolbars: light and color adjustments with a histogram, filters, crop and straighten, layers you paint, write and put stickers on, an undo history and export. Phone-first modes on small screens.',
    icon: 'photo_filter',
    uses: ['MMenu', 'MContextMenu', 'MToolbar', 'MSlider', 'MTabs', 'MDragDropList', 'MSplitButton', 'MSegmentedButton', 'MColorPickerModal', 'MEmojiSelector', 'MFileUpload', 'MHotkeys', 'MKbd'],
    component: () => import('./photo/PhotoExample.vue'),
  },
  {
    id: 'store',
    title: 'Store',
    description:
      'A home-goods shop from browsing to checkout: a hero carousel, filters beside the grid (in a sheet on phones), product pages with a gallery and reviews, a cart with coupons, and a four-step checkout with validated forms.',
    icon: 'storefront',
    uses: ['MStepper', 'MTextField', 'MMaskField', 'MSelect', 'MRadioGroup', 'MSimpleCarousel', 'MSupportingPane', 'MSideSheet', 'MLightbox', 'MRating', 'MResult'],
    component: () => import('./store/StoreExample.vue'),
  },
  {
    id: 'flick',
    title: 'Flick',
    description:
      'A video site whose videos really play, each one a live shader: a home grid with topics and Shorts, a player with seek previews, speed, quality, theater and full screen, comments, a mini player you swipe away, vertical Shorts, channels, search and your playlists.',
    icon: 'smart_display',
    uses: ['MShader', 'MNavigationDrawer', 'MShortNavigationBar', 'MSearchBar', 'MSeekBar', 'MSlider', 'MMenu', 'MButtonGroup', 'MCarousel', 'MSwipeToDismiss', 'MAspectRatio', 'MBottomSheet', 'MQRCode', 'usePageProgress'],
    component: () => import('./flick/FlickExample.vue'),
  },
  {
    id: 'orvian',
    title: 'Orvian',
    description:
      'A public map viewer for an MVT Server, rebuilt on MMap: the style\'s layers in groups with legends and opacity, base maps, click for a lot\'s data, hover summaries, place search, measuring and a remembered view, over a made-up town.',
    icon: 'public',
    uses: ['MMap', 'MMapLayers', 'MMapBaseLayers', 'MMapIdentify', 'MMapHover', 'MMapMeasure', 'MMapSearch', 'MWindow', 'MFab'],
    component: () => import('./orvian/OrvianExample.vue'),
  },
  {
    id: 'recipes',
    title: 'Recipes',
    description:
      'A cooking app that shows off Material You\'s content color: every dish builds its own color scheme, so cards and pages wear the food\'s colors. Shelves of dishes cut into expressive shapes, recipes that scale with servings, a full-screen cook mode with timers, saved dishes and a merged grocery list.',
    icon: 'skillet',
    uses: ['generateScheme', 'MShape', 'MCarousel', 'MList', 'MCircleProgressBar', 'MLoadingIndicator', 'MSwipeToDismiss', 'MBottomSheet', 'MNavigationRail', 'MShortNavigationBar', 'MProgressBar', 'useToast'],
    component: () => import('./recipes/RecipesExample.vue'),
  },
  {
    id: 'files',
    title: 'Files',
    description:
      'A cloud drive where every file opens for real: PDFs you search, zoom and annotate with highlights, notes and drawings, videos and music that play, and photos in a lightbox. Folders, recent, starred and trash with undo, grid or list, multi-select, right-click menus and drag-and-drop uploads.',
    icon: 'folder_open',
    uses: ['MPdfViewer', 'MVideoPlayer', 'MAudioPlayer', 'usePdf', 'MNavigationDrawer', 'MBreadcrumbs', 'MSegmentedButton', 'MContextMenu', 'MLightbox', 'MSideSheet', 'MChip', 'useToast'],
    component: () => import('./files/FilesExample.vue'),
  },
  {
    id: 'automations',
    title: 'Automations',
    description:
      'A workflow builder in the style of n8n or Zapier: drag triggers, actions and conditions onto a canvas, connect them, set each one up, and test run the workflow as every step lights up in turn down the branch it takes. Undo, copy and paste, tidy up.',
    icon: 'cable',
    uses: ['MFlow', 'MFlowNode', 'MFlowHandle', 'MFlowControls', 'MFlowMinimap', 'layoutLayered', 'MSideSheet', 'MBottomSheet', 'MSelect', 'MTextField', 'useToast'],
    component: () => import('./automations/AutomationsExample.vue'),
  },
  {
    id: 'org',
    title: 'Org Chart',
    description:
      'A company\'s org chart that lays itself out: fold and unfold teams, filter by department, search and fly to anyone, open a profile, and drag a person onto someone else to change who they report to as every card springs to its new place.',
    icon: 'account_tree',
    uses: ['MFlow', 'layoutTree', 'MFlowControls', 'MFlowMinimap', 'MAvatar', 'MChip', 'MSegmentedButton', 'MSearchField', 'MSideSheet', 'MList', 'useToast'],
    component: () => import('./org/OrgExample.vue'),
  },
  {
    id: 'maxflow',
    title: 'Max Flow',
    description:
      'Maximum flow, step by step: build a network or pick one, then watch Edmonds–Karp, Dinic or the wave algorithm solve it. Every augmenting path lights up as flow is pushed (backwards when it cancels flow), Dinic shows each phase\'s levels, and the end marks a minimum cut. Step back and forth, or play it.',
    icon: 'valve',
    uses: ['MFlow', 'MFlowHandle', 'MFlowControls', 'MAnimatedNumber', 'MSegmentedButton', 'MSelect', 'MNumberField', 'MSlider', 'MProgressBar', 'MSideSheet'],
    component: () => import('./maxflow/MaxflowExample.vue'),
  },
  {
    id: 'roadmap',
    title: 'Roadmap',
    description:
      'A project planner: phases, tasks and milestones on a Gantt chart. Drag to reschedule as everything that depends on a task follows it, link tasks, see the critical path and how far the plan slipped from its baseline, and import or export CSV, JSON or Microsoft Project.',
    icon: 'view_timeline',
    uses: ['MGantt', 'MGanttControls', 'criticalPath', 'toMsProjectXml', 'MSideSheet', 'MDatePicker', 'MSlider', 'MMenu', 'MAvatar', 'useToast'],
    component: () => import('./roadmap/RoadmapExample.vue'),
  },
  {
    id: 'shifts',
    title: 'Shifts',
    description:
      'A restaurant\'s staff rota for the week: drag shifts to another hour or another person, add them by dragging across empty time, and catch double bookings and anyone over their contracted hours.',
    icon: 'badge',
    uses: ['MResourceTimeline', 'MGanttControls', 'MChip', 'MDialog', 'MBottomSheet', 'MTimePicker', 'MDatePicker', 'MSwitch', 'useToast'],
    component: () => import('./shifts/ShiftsExample.vue'),
  },
  {
    id: 'circuits',
    title: 'Circuits',
    description:
      'A digital logic simulator: wire gates, multiplexers, adders, flip-flops, registers, a program counter, ROM and RAM into anything up to a small CPU, and watch every wire show its value as the clock ticks. Starts on Tiny8, an 8-bit CPU running Fibonacci from its ROM.',
    icon: 'memory',
    uses: ['MFlow', 'MFlowHandle', 'MFlowControls', 'MFlowMinimap', 'MSwitch', 'MSegmentedButton', 'MSelect', 'MMenu', 'MSideSheet', 'useToast'],
    component: () => import('./circuits/CircuitsExample.vue'),
  },
  {
    id: 'sketchbook',
    title: 'Sketchbook',
    description:
      'Boards and notebooks to draw and write in: pens that follow a stylus\' pressure, an eraser that cuts strokes (and the pen\'s eraser end), shapes, text, a lasso, layers, ruled or squared paper, a photo to trace, PNG and SVG export. Kept in your browser.',
    icon: 'draw',
    uses: ['MDrawCanvas', 'MDrawToolbar', 'MDrawLayers', 'MMenu', 'MSideSheet', 'useToast'],
    component: () => import('./sketchbook/SketchbookExample.vue'),
  },
  {
    id: 'floor',
    title: 'Floor',
    description:
      'A restaurant host stand on a floor plan: every table colored by what\'s happening there, minutes seated, a waitlist that points at the table that fits each party, bills, joined tables; then switch to Layout and move tables, add new ones, draw walls and zones.',
    icon: 'table_restaurant',
    uses: ['MFloorPlan', 'MSegmentedButton', 'MChip', 'MNumberField', 'MSlider', 'MBottomSheet', 'MMenu', 'useToast'],
    component: () => import('./floor/FloorExample.vue'),
  },
  {
    id: 'casino',
    title: 'Casino',
    description:
      'A play-chip casino around the games family: blackjack on a felt table, European roulette with every bet on the layout, a slot machine whose paytable shows the real odds, dice, a coin toss, scratch tickets and a daily bonus wheel.',
    icon: 'playing_cards',
    uses: ['MPlayingCard', 'MBetChip', 'MRoulette', 'MRouletteTable', 'MSlotMachine', 'MDice', 'MCoinFlip', 'MScratchCard', 'MSpinWheel', 'MScheme', 'MAnimatedNumber', 'useConfetti'],
    component: () => import('./casino/CasinoExample.vue'),
  },
]

export const exampleSource = (id: string) => `${SOURCE_BASE}/${id}`
