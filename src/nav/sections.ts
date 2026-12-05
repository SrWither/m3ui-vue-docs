import type { DrawerSection, DrawerItem, SpotlightResult } from '@m3ui-vue/m3ui-vue'
import { examples } from '@/examples/registry'

export const iconMap: Record<string, string> = {
  MScrollField: 'swipe_vertical', MDragHandle: 'drag_handle', MSwipeToDismiss: 'swipe_left', MTransition: 'animation', MContainerTransform: 'open_in_full', useContainerTransform: 'open_in_full', MButton: 'smart_button', MIconButton: 'touch_app', MFab: 'add_circle', MFabMenu: 'apps',MSplitButton: 'call_split', MButtonGroup: 'view_week', MSegmentedButton: 'toggle_on', MToggleButton: 'change_circle', MCopyButton: 'content_copy', MExportButton: 'file_download',
  MTextField: 'edit', MForm: 'fact_check', MFormRenderer: 'dynamic_form', MFormBuilder: 'build', Validators: 'rule', MSelect: 'arrow_drop_down_circle', MMultiSelect: 'checklist', MAutocomplete: 'search', MMultiAutocomplete: 'filter_list', MTagInput: 'sell', MCheckbox: 'check_box', MSwitch: 'toggle_on',
  MRadioGroup: 'radio_button_checked', MSlider: 'tune', MSeekBar: 'line_start_circle', MRating: 'star_half', MCreditCardInput: 'credit_card', MPosKeypad: 'dialpad', MBeforeAfter: 'compare', MSeatMap: 'event_seat', MOrderTicket: 'receipt_long', MReceipt: 'receipt', MProductConfigurator: 'tune', MAvailabilityCalendar: 'date_range', MTicket: 'confirmation_number', MCandlestickChart: 'candlestick_chart', MOrderBook: 'menu_book', MMortgageCalculator: 'calculate', MBodyMap: 'accessibility_new', MOdontogram: 'dentistry', MVitalsChart: 'monitor_heart', MQuiz: 'quiz', MCertificate: 'workspace_premium', MDatePicker: 'calendar_today',
  MDatePickerModal: 'event', MDateRangePickerModal: 'date_range',
  MTimePicker: 'schedule', MTimePickerModal: 'schedule', MTimeScroll: 'more_time',
  MColorPicker: 'palette', MColorPickerModal: 'palette',
  MAlert: 'warning', useToast: 'chat_bubble', useConfirm: 'help', useUndo: 'undo', MAvatarGroup: 'group', MVirtualList: 'format_list_bulleted', MReactions: 'add_reaction', MCommentThread: 'forum', useNotification: 'notifications_active',
  MDialog: 'open_in_new', MConfirmDialog: 'help', MTooltip: 'info',
  MProgressBar: 'linear_scale', MPageProgress: 'route', MCircleProgressBar: 'donut_large', MSpinner: 'progress_activity', MLoadingIndicator: 'blur_on', MPullToRefresh: 'swipe_down_alt', MExpansionPanel: 'expand_more', MCollapse: 'unfold_less', MNotificationCenter: 'notifications',
  MCard: 'crop_square', MChip: 'label', MBadge: 'notifications', MAvatar: 'account_circle',
  MIcon: 'emoji_symbols', MDivider: 'horizontal_rule', MStatCard: 'analytics', MAnimatedNumber: 'pin', MCountdown: 'timer', MTypewriter: 'keyboard', MMeterGroup: 'stacked_bar_chart', MCalendarHeatmap: 'calendar_view_month', MPhoneInput: 'call', MMentionField: 'alternate_email', MCronField: 'event_repeat', MCountrySelect: 'public', MTimezoneSelect: 'travel_explore', MSparkline: 'show_chart', MTimeline: 'timeline', MTrackingTimeline: 'local_shipping',
  MSkeleton: 'rectangle', MEmptyState: 'inbox', MTree: 'account_tree', MList: 'list',
  MEmoji: 'sentiment_satisfied', MEmojiButton: 'add_reaction', MEmojiSelector: 'emoji_emotions',
  MTabs: 'tab', MMenu: 'menu', MMenuBar: 'menu_open', MContextMenu: 'more_vert', MBreadcrumbs: 'chevron_right',
  MStepper: 'format_list_numbered', MPagination: 'last_page', MLink: 'link', MNavigationBar: 'bottom_navigation', MShortNavigationBar: 'dock_to_bottom',
  MNavigationDrawer: 'side_navigation', MNavigationRail: 'dock_to_left',
  MToolbar: 'toolbar', MTopAppBar: 'web_asset', MSearchBar: 'search', MSearchField: 'search', MAppBarWithSearch: 'manage_search',
  MContainer: 'crop_free', MGrid: 'grid_view', MStack: 'view_agenda', MFlex: 'view_stream',
  MSpacer: 'space_bar', MCenter: 'center_focus_strong', MBox: 'check_box_outline_blank',
  MSplitter: 'vertical_split', MMasonry: 'dashboard', MDashboardGrid: 'dashboard_customize', MAppLayout: 'view_sidebar', MScaffold: 'web_asset', useWindowSizeClass: 'devices', MNavigationSuite: 'responsive_layout', MListDetail: 'view_list', MSupportingPane: 'view_column_2',
  MScrollable: 'swap_vert', MFullscreen: 'fullscreen', MOverlay: 'filter_none',
  MText: 'text_fields', MTitle: 'title', MSubtitle: 'subtitles', MKbd: 'keyboard', MSection: 'view_day',
  MResponsive: 'devices', MRelative: 'photo_size_select_large', MSticky: 'push_pin',
  MAbsolute: 'open_with', MAspectRatio: 'aspect_ratio', MShape: 'interests', MFixed: 'picture_in_picture', MFooter: 'call_to_action',
  MResult: 'check_circle', MDateRangePicker: 'date_range', MAppBar: 'web', MBottomAppBar: 'bottom_navigation',
  MNumberField: 'pin', MMaskField: 'password', MPinInput: 'dialpad', MPasswordMeter: 'security', MSignaturePad: 'draw', MRelativeTime: 'schedule', MQRCode: 'qr_code_2', MBarcode: 'barcode', MCarousel: 'view_carousel', MSimpleCarousel: 'view_carousel',
  MChatBubble: 'chat_bubble', MBottomSheet: 'drag_handle', MBottomSheetScaffold: 'vertical_split', MSideSheet: 'dock_to_right', MLoadingOverlay: 'hourglass_top', MWindow: 'picture_in_picture', MBar: 'web_asset',
  MTable: 'table_chart', MDataTable: 'table_view', MFilterBuilder: 'filter_alt', MTreeTable: 'account_tree', MVirtualTable: 'view_list', MSpreadsheet: 'grid_on',
  MFileUpload: 'upload_file', MImageCropper: 'crop', MDragDropList: 'drag_indicator', MTransferList: 'swap_horiz',
  MScheme: 'format_paint', MHotkeys: 'keyboard', MInfiniteScroll: 'all_inclusive', MTour: 'tour', useDevice: 'devices',
  MCodeEditor: 'code', MDiffViewer: 'difference', MJsonEditor: 'data_object', MJsonViewer: 'data_array',
  MMarkdown: 'article', MTerminal: 'terminal', MRichTextEditor: 'format_bold',
  MCalendar: 'calendar_month', MScheduler: 'event_note', MKanban: 'view_kanban',
  MCommandPalette: 'keyboard_command_key', MSpotlightSearch: 'search', MChart: 'bar_chart', MMap: 'map', MShader: 'gradient',
  MMapMarker: 'location_on', MMapPopup: 'chat_bubble', MMapGeoJson: 'polyline', MMapCluster: 'bubble_chart', MMapRoute: 'route', MMapControl: 'tune', MMapLayers: 'layers', MMapBaseLayers: 'satellite_alt', MMapIdentify: 'info', MMapFeatureInfo: 'list_alt', MMapHover: 'arrow_selector_tool', MMapMeasure: 'straighten', MMapDraw: 'draw', MMapFilter: 'filter_alt', MMapSearch: 'travel_explore', MAddressField: 'home_pin',
  MVideoPlayer: 'smart_display', MAudioPlayer: 'music_note', MAudioRecorder: 'mic', MCameraCapture: 'photo_camera', MQRScanner: 'qr_code_scanner', useMediaPlayer: 'play_circle', MPdfViewer: 'picture_as_pdf', MPdfSigner: 'signature', usePdf: 'description', MFlow: 'account_tree', MFlowNode: 'crop_square', MFlowHandle: 'radio_button_checked', MFlowControls: 'zoom_in', MFlowMinimap: 'picture_in_picture', useFlow: 'account_tree', MGantt: 'view_timeline', MResourceTimeline: 'calendar_view_week', MGanttControls: 'tune', useGantt: 'view_timeline', MFloorPlan: 'table_restaurant', MFloorPlanToolbar: 'construction', MFloorPlanInspector: 'tune', useFloorPlan: 'table_restaurant', MDrawCanvas: 'draw', MDrawToolbar: 'stylus', MDrawLayers: 'layers', useDrawing: 'draw',
  MSpinWheel: 'toys_fan', MRoulette: 'casino', MRouletteTable: 'grid_on', MSlotMachine: 'view_week', MDice: 'casino', MCoinFlip: 'monetization_on', MScratchCard: 'confirmation_number', MPlayingCard: 'style', MBetChip: 'paid',
  useTheme: 'dark_mode', useThemeTokens: 'format_paint', useColorPalette: 'palette', useLocale: 'translate', usePageProgress: 'route', useDebounce: 'timer', useAutoGrow: 'expand', useScrollReveal: 'animation', useSpring: 'animation', useConfetti: 'celebration', useFireworks: 'flare', useReactions: 'add_reaction', useFieldBg: 'format_color_fill', useMap: 'map', useMapLayers: 'layers', useMapFilter: 'filter_alt',
  'v-ripple': 'touch_app', 'v-reveal': 'animation', 'v-state-layer': 'layers', 'v-tooltip': 'tooltip', 'v-focus-ring': 'center_focus_strong', 'v-scroll-elevation': 'vertical_align_top', 'v-long-press': 'touch_app', 'v-swipe': 'swipe', 'v-click-outside': 'ads_click', 'v-skeleton': 'view_day', 'v-sparkle': 'auto_awesome',
}

// Top-level groups outside Components (Composables, Directives): one page per entry under
// src/pages/<group>/<name>.vue, routed at /<group>/<lowercased name>.
export const composableNames = ['useTheme', 'useThemeTokens', 'useColorPalette', 'useLocale', 'useToast', 'useConfirm', 'useUndo', 'useNotification', 'usePageProgress', 'useWindowSizeClass', 'useDevice', 'useDebounce', 'useAutoGrow', 'useSpring', 'useScrollReveal', 'useConfetti', 'useFireworks', 'useReactions', 'useContainerTransform', 'useFieldBg', 'Validators', 'useMap', 'useMapLayers', 'useMapFilter', 'useMediaPlayer', 'usePdf', 'useFlow', 'useGantt', 'useDrawing', 'useFloorPlan']
export const directiveNames = ['v-ripple', 'v-state-layer', 'v-tooltip', 'v-focus-ring', 'v-scroll-elevation', 'v-long-press', 'v-swipe', 'v-click-outside', 'v-skeleton', 'v-sparkle', 'v-reveal']

function pages(base: string, names: string[]): DrawerItem[] {
  return names.map(n => ({ value: `${base}/${n.toLowerCase()}`, label: n, icon: iconMap[n] ?? 'code', to: `${base}/${n.toLowerCase()}` }))
}

// One page per component: src/pages/components/<section>/<Component>.vue, routed at
// /components/<section>/<lowercased name> (see router.ts).
function ch(base: string, names: string[]): DrawerItem[] {
  return pages(base, names)
}

export const sections: DrawerSection[] = [
  {
    title: 'Getting Started',
    icon: 'rocket_launch',
    collapsible: true,
    items: [
      { value: '/', label: 'Introduction', icon: 'home', to: '/' },
      { value: '/about', label: 'About', icon: 'info', to: '/about' },
      { value: '/getting-started/setup', label: 'Setup', icon: 'build', to: '/getting-started/setup' },
      { value: '/getting-started/nuxt', label: 'Nuxt & SSR', icon: 'dns', to: '/getting-started/nuxt' },
      { value: '/getting-started/i18n', label: 'i18n', icon: 'translate', to: '/getting-started/i18n' },
      { value: '/getting-started/rtl', label: 'Right to left', icon: 'format_textdirection_r_to_l', to: '/getting-started/rtl' },
      { value: '/getting-started/ai', label: 'AI agents', icon: 'smart_toy', to: '/getting-started/ai' },
    ],
  },
  {
    title: 'Integrations',
    icon: 'extension',
    collapsible: true,
    items: [
      { value: '/integrations/electron', label: 'Electron', icon: 'desktop_windows', to: '/integrations/electron',
        children: [
          { value: '/integrations/electron/mtitlebar', label: 'MTitleBar', icon: 'web_asset', to: '/integrations/electron/mtitlebar' },
          { value: '/integrations/electron/useelectronwindow', label: 'useElectronWindow', icon: 'function', to: '/integrations/electron/useelectronwindow' },
        ] },
    ],
  },
  {
    title: 'Components',
    icon: 'widgets',
    collapsible: true,
    items: [
      { value: '/components/buttons', label: 'Buttons', icon: 'smart_button', to: '/components/buttons',
        children: ch('/components/buttons', ['MButton', 'MIconButton', 'MFab', 'MFabMenu', 'MSplitButton', 'MButtonGroup', 'MSegmentedButton', 'MToggleButton', 'MCopyButton', 'MExportButton']) },
      { value: '/components/inputs', label: 'Inputs', icon: 'input', to: '/components/inputs',
        children: ch('/components/inputs', ['MForm', 'MFormRenderer', 'MFormBuilder', 'MTextField', 'MNumberField', 'MMaskField', 'MPinInput', 'MPosKeypad', 'MCreditCardInput', 'MPhoneInput', 'MProductConfigurator', 'MPasswordMeter', 'MSignaturePad', 'MSelect', 'MMultiSelect', 'MAutocomplete', 'MMultiAutocomplete', 'MTagInput', 'MMentionField', 'MCronField', 'MCountrySelect', 'MTimezoneSelect', 'MSearchField', 'MCheckbox', 'MSwitch', 'MRadioGroup', 'MSlider', 'MSeekBar', 'MScrollField', 'MRating', 'MDatePicker', 'MDatePickerModal', 'MDateRangePicker', 'MDateRangePickerModal', 'MAvailabilityCalendar', 'MTimePicker', 'MTimePickerModal', 'MTimeScroll', 'MColorPicker', 'MColorPickerModal']) },
      { value: '/components/feedback', label: 'Feedback', icon: 'feedback', to: '/components/feedback',
        children: ch('/components/feedback', ['MAlert', 'MDialog', 'MConfirmDialog', 'MTooltip', 'MProgressBar', 'MPageProgress', 'MCircleProgressBar', 'MSpinner', 'MLoadingIndicator', 'MPullToRefresh', 'MExpansionPanel', 'MCollapse', 'MNotificationCenter']) },
      { value: '/components/data-display', label: 'Data Display', icon: 'dashboard', to: '/components/data-display',
        children: ch('/components/data-display', ['MCard', 'MChip', 'MBadge', 'MAvatar', 'MAvatarGroup', 'MIcon', 'MDivider', 'MStatCard', 'MAnimatedNumber', 'MCountdown', 'MTypewriter', 'MMeterGroup', 'MCalendarHeatmap', 'MSparkline', 'MTimeline', 'MTrackingTimeline', 'MSkeleton', 'MEmptyState', 'MResult', 'MTree', 'MList', 'MVirtualList', 'MEmoji', 'MEmojiButton', 'MEmojiSelector', 'MReactions', 'MCarousel', 'MSimpleCarousel', 'MLightbox', 'MBeforeAfter', 'MOrderTicket', 'MReceipt', 'MTicket', 'MCertificate', 'MChatBubble', 'MCommentThread', 'MRelativeTime']) },
      { value: '/components/navigation', label: 'Navigation', icon: 'menu_open', to: '/components/navigation',
        children: ch('/components/navigation', ['MTabs', 'MMenu', 'MMenuBar', 'MContextMenu', 'MBreadcrumbs', 'MLink', 'MStepper', 'MPagination', 'MNavigationBar', 'MShortNavigationBar', 'MNavigationDrawer', 'MNavigationRail', 'MToolbar', 'MTopAppBar', 'MBottomAppBar', 'MSearchBar', 'MAppBarWithSearch', 'MAppBar']) },
      { value: '/components/layout', label: 'Layout', icon: 'grid_view', to: '/components/layout',
        children: ch('/components/layout', ['MContainer', 'MGrid', 'MStack', 'MSplitter', 'MDragHandle', 'MMasonry', 'MDashboardGrid', 'MText', 'MTitle', 'MSubtitle', 'MKbd', 'MFlex', 'MSpacer', 'MCenter', 'MBox', 'MSection', 'MResponsive', 'MRelative', 'MAbsolute', 'MFixed', 'MSticky', 'MScrollable', 'MAspectRatio', 'MShape', 'MAppLayout', 'MScaffold', 'MNavigationSuite', 'MListDetail', 'MSupportingPane', 'MFooter', 'MOverlay', 'MFullscreen']) },
      { value: '/components/overlays', label: 'Overlays', icon: 'layers', to: '/components/overlays',
        children: ch('/components/overlays', ['MBottomSheet', 'MBottomSheetScaffold', 'MSideSheet', 'MLoadingOverlay', 'MWindow', 'MBar']) },
      { value: '/components/tables', label: 'Tables', icon: 'table_chart', to: '/components/tables',
        children: ch('/components/tables', ['MTable', 'MDataTable', 'MTreeTable', 'MVirtualTable', 'MSpreadsheet', 'MFilterBuilder']) },
      { value: '/components/utility', label: 'Utility', icon: 'build', to: '/components/utility',
        children: ch('/components/utility', ['MScheme', 'MFileUpload', 'MImageCropper', 'MDragDropList', 'MSwipeToDismiss', 'MTransferList', 'MTransition', 'MContainerTransform', 'MHotkeys', 'MInfiniteScroll', 'MTour']) },
      { value: '/components/editors', label: 'Editors', icon: 'code', to: '/components/editors',
        children: ch('/components/editors', ['MCodeEditor', 'MDiffViewer', 'MJsonEditor', 'MJsonViewer', 'MMarkdown', 'MTerminal', 'MRichTextEditor']) },
      { value: '/components/advanced', label: 'Advanced', icon: 'auto_awesome', to: '/components/advanced',
        children: ch('/components/advanced', ['MCalendar', 'MScheduler', 'MKanban', 'MCommandPalette', 'MSpotlightSearch', 'MChart', 'MShader', 'MQRCode', 'MBarcode', 'MSeatMap', 'MCandlestickChart', 'MOrderBook', 'MMortgageCalculator', 'MBodyMap', 'MOdontogram', 'MVitalsChart', 'MQuiz']) },
      { value: '/components/map', label: 'Map', icon: 'map', to: '/components/map',
        children: ch('/components/map', ['MMap', 'MMapMarker', 'MMapPopup', 'MMapGeoJson', 'MMapCluster', 'MMapRoute', 'MMapControl', 'MMapLayers', 'MMapBaseLayers', 'MMapIdentify', 'MMapFeatureInfo', 'MMapHover', 'MMapMeasure', 'MMapDraw', 'MMapFilter', 'MMapSearch', 'MAddressField']) },
      { value: '/components/media', label: 'Media', icon: 'play_circle', to: '/components/media',
        children: ch('/components/media', ['MVideoPlayer', 'MAudioPlayer', 'MAudioRecorder', 'MCameraCapture', 'MQRScanner']) },
      { value: '/components/pdf', label: 'PDF', icon: 'picture_as_pdf', to: '/components/pdf',
        children: ch('/components/pdf', ['MPdfViewer', 'MPdfSigner']) },
      { value: '/components/flow', label: 'Flow', icon: 'account_tree', to: '/components/flow',
        children: ch('/components/flow', ['MFlow', 'MFlowNode', 'MFlowHandle', 'MFlowControls', 'MFlowMinimap']) },
      { value: '/components/gantt', label: 'Gantt', icon: 'view_timeline', to: '/components/gantt',
        children: ch('/components/gantt', ['MGantt', 'MResourceTimeline', 'MGanttControls']) },
      { value: '/components/draw', label: 'Drawing', icon: 'draw', to: '/components/draw',
        children: ch('/components/draw', ['MDrawCanvas', 'MDrawToolbar', 'MDrawLayers']) },
      { value: '/components/floorplan', label: 'Floor plan', icon: 'table_restaurant', to: '/components/floorplan',
        children: ch('/components/floorplan', ['MFloorPlan', 'MFloorPlanToolbar', 'MFloorPlanInspector']) },
      { value: '/components/games', label: 'Games', icon: 'casino', to: '/components/games',
        children: ch('/components/games', ['MSpinWheel', 'MRoulette', 'MRouletteTable', 'MSlotMachine', 'MDice', 'MCoinFlip', 'MScratchCard', 'MPlayingCard', 'MBetChip']) },
    ],
  },
  {
    title: 'Composables',
    icon: 'function',
    collapsible: true,
    items: [
      { value: '/composables', label: 'All composables', icon: 'apps', to: '/composables' },
      ...pages('/composables', composableNames),
    ],
  },
  {
    title: 'Directives',
    icon: 'bolt',
    collapsible: true,
    items: [
      { value: '/directives', label: 'All directives', icon: 'apps', to: '/directives' },
      ...pages('/directives', directiveNames),
    ],
  },
  {
    title: 'Styles',
    icon: 'palette',
    collapsible: true,
    items: [
      { value: '/styles/palettes', label: 'Palettes', icon: 'color_lens', to: '/styles/palettes' },
      { value: '/styles/colors', label: 'Colors', icon: 'format_color_fill', to: '/styles/colors' },
      { value: '/styles/typography', label: 'Typography', icon: 'text_fields', to: '/styles/typography' },
      { value: '/styles/shapes', label: 'Shapes', icon: 'rounded_corner', to: '/styles/shapes' },
      { value: '/styles/spacing', label: 'Spacing', icon: 'straighten', to: '/styles/spacing' },
      { value: '/styles/motion', label: 'Motion', icon: 'motion_mode', to: '/styles/motion' },
      { value: '/styles/palette-builder', label: 'Palette Builder', icon: 'auto_fix_high', to: '/styles/palette-builder' },
    ],
  },
  {
    title: 'Examples',
    icon: 'design_services',
    collapsible: true,
    items: [
      { value: '/examples', label: 'All examples', icon: 'apps', to: '/examples' },
      ...examples.map((e) => ({ value: `/examples/${e.id}`, label: e.title, icon: e.icon, to: `/examples/${e.id}` })),
    ],
  },
  {
    title: 'More',
    icon: 'info',
    collapsible: true,
    items: [
      { value: '/changelog', label: 'Changelog', icon: 'history', to: '/changelog' },
    ],
  },
]

// Flattened, in order, from just the Components section's per-component
// entries — used by ComponentPager for Prev/Next links. Derived from the
// same `sections` the sidebar renders, so it can't drift out of sync.
export const componentPageOrder: { name: string; to: string; section: string }[] =
  sections
    .find((s) => s.title === 'Components')!
    .items.flatMap((item) =>
      (item.children ?? []).map((child) => ({
        name: child.label,
        to: String(child.to),
        section: item.label,
      })),
    )

// Prev/Next order inside each top-level group (overview item excluded), same shape as componentPageOrder.
export const groupPageOrders: { name: string; to: string; section: string }[][] =
  [
    ...(['Composables', 'Directives'] as const).map((title) =>
      sections
        .find((s) => s.title === title)!
        .items.slice(1)
        .map((item) => ({ name: item.label, to: String(item.to), section: title })),
    ),
    // Each integration's pages, in their own order
    ...sections
      .find((s) => s.title === 'Integrations')!
      .items.map((item) => (item.children ?? []).map((child) => ({ name: child.label, to: String(child.to), section: item.label }))),
  ]

// Flattened once from the same `sections` the sidebar renders, so search
// results and the nav tree can never drift out of sync with each other.
export const searchIndex: SpotlightResult[] = sections.flatMap((section) =>
  section.items.flatMap((item): SpotlightResult[] => {
    const own: SpotlightResult = {
      id: String(item.to ?? item.value),
      title: item.label,
      icon: item.icon,
      category: section.title,
    }
    if (!item.children?.length) return [own]
    const children = item.children.map((child): SpotlightResult => ({
      id: String(child.to ?? child.value),
      title: child.label,
      icon: child.icon,
      category: item.label,
    }))
    return [own, ...children]
  }),
)
