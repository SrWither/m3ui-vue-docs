<script setup lang="ts">
import { MStack, MFlex, MChip, MIcon, MDivider, MCard } from '@m3ui-vue/m3ui-vue'

interface ChangeEntry {
  added?: string[]
  changed?: string[]
  fixed?: string[]
}

interface Version {
  version: string
  date: string
  changes: ChangeEntry
}

const versions: Version[] = [
  {
    version: '1.13.0',
    date: '2026-12-05',
    changes: {
      added: [
        'MMenuBar: a desktop-style menu bar (File, Edit, View…) of MMenus, with submenus, checks, shortcut hints, icon titles and keyboard navigation between menus',
        'MSpinWheel: labels (auto, upright or radial) and highlightResult',
      ],
      changed: [
        'MSpinWheel redesign: rounded slices with a gap, a rim with pegs, a rounded pointer and a centered hub, icons sized to the wheel, labels upright or along the radius. After a spin the other slices dim (highlightResult, on by default)',
        'MCoinFlip has thickness: an edge shows while it turns',
      ],
    },
  },
  {
    version: '1.12.0',
    date: '2026-12-04',
    changes: {
      added: [
        'New Games section: MSpinWheel, MRoulette, MRouletteTable, MSlotMachine, MDice, MCoinFlip, MScratchCard, MPlayingCard and MBetChip. They animate to the result you pass (from your server for real money) and draw one with crypto.getRandomValues only when you don\'t',
        'Roulette rules for client and server: wheel orders, rouletteColor(), outsideNumbers() and settleRoulette() with the standard payouts',
      ],
    },
  },
  {
    version: '1.11.1',
    date: '2026-12-04',
    changes: {
      fixed: [
        'Count labels in MDataTable, MTable and MJsonViewer follow each locale\'s plural rules instead of adding an English "s" ("3 seleccionados", "1 Datensatz", "5 rekordów"); a bare word passed as the label no longer gets an "s"',
      ],
    },
  },
  {
    version: '1.11.0',
    date: '2026-12-04',
    changes: {
      added: [
        'A warning color role (warning, on-warning, warning-container, on-warning-container), and dynamic color harmonizes success and warning with the seed',
        'New: MLink, a text link that handles external links (rel, new tab, icon), downloads and a disabled state',
        'New: useConfirm(), a confirm dialog you await, with a queue and async onConfirm',
        'MPagination variant="pages": the page numbers',
        'MAvatar photos (src, alt), icon and slot; avatarSrc on MListItem and MChatBubble',
        'MDataTable state from outside: v-model:sort, v-model:expanded, v-model:hidden-columns, rowClass, caption, rowKey as a function',
        'Key sequences in MHotkeys (\'g i\')',
        'createM3UI({ motionScheme, reducedMotion }): one motion scheme for the app and a reduced-motion switch',
        'Polish (plLocale) and plural forms in locale strings (formatMessage)',
        'MIconButton width (narrow, default, wide), MText emphasized variants, MIcon weight/grade/opticalSize and a --font-brand token',
        'description on MCheckbox, MSwitch, MRadio and MRadioGroup options',
        'useToast description and max, useTheme isDark',
      ],
      changed: [
        'Attributes on form fields (inputmode, maxlength, aria-*…) reach the native input; class, style, id and data-* stay on the wrapper',
        'Warning alerts, results and toasts are amber (the warning role), success toasts use the theme\'s success',
        'Small buttons and icon buttons take a 48px tap on touch screens',
        'A hidden MDataTable column can be shown again from the column menu',
        'useDevice is right from the first render and follows the SSR viewport',
        'MButton with a custom color picks its text color by contrast, and the tonal variant is tinted',
        'Focus rings are secondary everywhere (a few components used primary), and chip remove buttons hover at 8%',
      ],
      fixed: [
        'Dialogs, sheets, the modal drawer and rail, the command palette and spotlight move focus inside, keep Tab there and give it back on close',
        'MNumberField\'s step buttons follow the locale',
        'MMultiSelect: the search bar no longer lets the options show through while the list scrolls',
        'Custom colors on MChip, MButton and the color panel work with any CSS color, not only hex',
        'useToast on the server no longer leaks toasts between requests',
        'Expressive menu groups and push submenus no longer break hydration in Nuxt',
        'Keyboard focus rings show again in MCarousel, the color picker, MImageCropper, MSpreadsheet, MPdfSigner, MScrollField and MFlow nodes',
      ],
    },
  },
  {
    version: '1.10.2',
    date: '2026-12-02',
    changes: {
      fixed: [
        'Right to left: sliders, progress bars, mirrored icons, the snackbar timer, tree arrows, MListDetail, MTransferList and the m3-rtl: variant follow dir again, not the page\'s lang (the slider\'s thumb moved against the finger with dir="rtl" and another lang)',
      ],
    },
  },
  {
    version: '1.10.1',
    date: '2026-11-30',
    changes: {
      fixed: [
        'MScaffold: a bottom bar that appears later (a navigation bar shown only on phones) no longer leaves the FAB over it',
      ],
    },
  },
  {
    version: '1.10.0',
    date: '2026-11-30',
    changes: {
      added: [
        'Spacing tokens: M3\'s 8dp spacing scale (space-0 to space-900) as Tailwind utilities, like p-space-200 or gap-space-100. See the new Spacing page',
        'Vibrant menus: color="vibrant" on MMenu and MContextMenu, M3\'s tertiary-based menu colors',
        'Drag MSwitch\'s thumb across; it settles to the closer side',
        'MScrollable scrollbar="interactive": M3\'s draggable scrollbar',
        'The wavy progress indicators go smoothly from indeterminate to a value, and the linear one has M3\'s real indeterminate look',
        'Selection mode in MList (multi-select): long press or tap an avatar to start, tap to check, long press and drag to check a range',
        'v-ripple options (layer, centered) and createM3UI({ ripple: false }) to turn the ripple off everywhere',
        'MScrollField itemHeight prop',
        'New: MScaffold (app frame with snackbar host), MVirtualList, MCommentThread, MReactions, MAvatarGroup and useUndo',
        'Resizable panes and a third (extra) pane in MListDetail and MSupportingPane',
        'Table checkboxes that show on hover (checkboxes="hover") and MMenu maxHeight',
      ],
      changed: [
        'The expressive menu panel is on surface-container-low, as in M3',
        'The type scale has M3\'s letter spacing',
        'Pressed state layers are 10% (were 12%), and keyboard focus shows a 10% layer',
        'Chips, cards, list and menu items, segmented buttons and selection controls have the press ripple',
        'MScrollField items are closer together (52px) and the field is 120px tall by default',
        'Small toggle and group buttons round to 8px while pressed (were 6px)',
      ],
      fixed: [
        'Flyout submenus of an expressive menu looked standard; they now get its rounded corners and gap groups',
        'A tall menu opened below its trigger and scrolled even when it fit above; it now opens on the side where it fits',
        'Plain menu items had no pressed or focused state layer',
        'Table selection checkboxes sat a little above the middle of their rows',
      ],
    },
  },
  {
    version: '1.9.0',
    date: '2026-11-29',
    changes: {
      added: [
        'Right-to-left support: put dir="rtl" on the page and the components mirror, from spacing and alignment to icons, sliders, switches, drawers, menus, swipes and arrow keys. Code, maps, charts and media controls stay as they are. See the new Right to left page',
        'Arabic locale (arLocale)',
        'createM3UI({ dir }) for server-rendered right-to-left apps (Nuxt: the module\'s dir option), so a drawer doesn\'t jump sides when hydrating',
        'MIcon mirror prop, start/end values for MNavigationDrawer side, MBadge position and MMenu align, and an m3-rtl: variant in the theme',
      ],
      changed: [
        'MNavigationDrawer side, MBadge position and MMenu align default to start/end: nothing changes left to right, and they mirror right to left',
      ],
      fixed: [
        'Tooltips on the library\'s buttons (MWindow title bar, MRichTextEditor toolbar, collapsed MNavigationDrawer, MCodeEditor copy, map controls and more) are the M3 plain tooltip instead of the browser\'s native title box; the toolbar and copy buttons also get an accessible name',
        'A right-to-left page was shifted sideways with a horizontal scrollbar: MListDetail\'s right-to-left rule moved the whole page instead of its panes',
      ],
    },
  },
  {
    version: '1.8.1',
    date: '2026-11-28',
    changes: {
      fixed: [
        'MPdfSigner and signPdf() move to their own entry point, @m3ui-vue/m3ui-vue/pdf-sign: in /pdf they made apps using MPdfViewer without pdf-lib fail to build',
      ],
    },
  },
  {
    version: '1.8.0',
    date: '2026-11-28',
    changes: {
      added: [
        'MSpreadsheet: editable cells like a small Excel, with formulas, a fill handle, copy and paste to and from Excel, undo, frozen rows and columns and resizable columns, smooth with thousands of rows; its formula engine is exported too',
        'MFormRenderer: a form from a JSON schema, with its rules, widths and fields that show only when another one has some value',
        'MFormBuilder: design forms without code (add, drag to reorder, edit, preview), saved as the JSON MFormRenderer draws',
        'MPdfSigner: sign and fill a PDF (signature drawn or typed and reused, initials, dates, text, checkboxes, several signers, a mode to place the fields) and download it signed',
        'MPdfViewer: a #page slot to draw your own marks over each page',
      ],
      changed: [
        'MMapRoute\'s duration defaults to auto: the vehicle moves for the time between its last two positions, at an even pace instead of stopping before each new one',
      ],
      fixed: [
        'MMapRoute\'s vehicle shook in Firefox (drawn at whole pixels); it glides there now as in Chrome',
      ],
    },
  },
  {
    version: '1.7.0',
    date: '2026-11-27',
    changes: {
      added: [
        'Form validation: MForm validates the fields inside it, shows every error and focuses the first on submit, takes a server\'s errors by field name and a whole-form schema (zod, valibot…)',
        'Every form field takes rules, name and validateOn and emits blur, from text fields and selects to pickers, checkboxes, file upload, signature pad, card input and the editors',
        'Built-in rules (required, email, url, minLength, maxLength, min, max, pattern, sameAs) with messages in the app\'s language, your own functions (async too), or a schema as a rule',
        'A string error is also the message, so vee-validate and Vuelidate plug straight in',
        'MCheckbox shows M3\'s error colors; the other controls show the message',
        'validateDebounce waits until typing stops before re-checking (one request for an async rule, not one per key)',
        'Server errors in MForm hide as soon as the field is edited and come back with the next response (keepErrors to keep them)',
        'MForm validate([names]) checks just some fields, for a wizard\'s step, and can focus the first error',
        'MMapRoute: a delivery or trip route on the map, travelled solid and ahead dotted, stops that fill once reached, and a vehicle that moves along the road from a progress or a live GPS position (kept on the right pass of out-and-back routes)',
        'osrmRouteProvider: real street routes (curves, roundabouts, one-way streets) for MMapRoute, from OSRM or any routing service',
        'MTrackingTimeline: an order\'s progress, with the arrival time counting down, stage icons whose current leg fills (from MMapRoute\'s progress), delayed and canceled states and the stages\' times',
      ],
      changed: [
        'MFileUpload\'s drop zone works with the keyboard (Tab, Enter, Space)',
      ],
      fixed: [
        '@blur on MTextField and the fields built on it now fires',
      ],
    },
  },
  {
    version: '1.6.2',
    date: '2026-11-26',
    changes: {
      fixed: [
        'MAudioRecorder: the waveform no longer runs over the timer in narrow spaces',
        'MMapBaseLayers: thumbnails show the library\'s tooltip instead of the browser\'s',
        'MMapMeasure: the area button has its own icon, distinct from MMapDraw\'s polygon',
      ],
    },
  },
  {
    version: '1.6.1',
    date: '2026-11-26',
    changes: {
      added: [
        'MNotificationCenter: an inbox grouped by day, with unread marks, a filter, mark all read and swipe to dismiss',
        'MDiffViewer: side-by-side or unified diffs with word highlights and folded context; diffLines() and diffWords() exported',
        'MDashboardGrid: a widget grid people rearrange (drag to move, corner to resize, springs, touch and keyboard), the layout as a v-model',
        'MAudioRecorder: voice notes with a live waveform, playback and review; out as a Blob with duration and peaks',
        'MCollapse (a height animation to the exact size, inert while closed), and MExpansionPanel header slots (#leading, #title, #subtitle, #trailing), flush and expandable',
        'MCameraCapture and MQRScanner: take a photo with the camera (preview, shutter, front / back, retake; out as a Blob), and read QR codes and barcodes through an M3 viewfinder',
        'MCountrySelect and MTimezoneSelect: every country (named in the app\'s language, with flags) and every IANA time zone (by UTC offset and city), searchable',
        'MCronField: a cron editor with schedule controls, a sentence in the app\'s language and the next runs; describeCron() and nextCronRuns() helpers',
        'MMentionField: a text field with @mentions and #tags at the caret, from your items or a search of yours; the picked ones, with ids, are a second v-model',
        'MFilterBuilder: visual filters (field · operator · value, all / any, nested groups) as a JSON v-model, with filterRows() to apply them to any table',
        'MAddressField: an address field for any form (no map needed) that looks places up and gives the picked place, with coordinates, as its v-model',
        'MMapDraw: draw and edit points, lines and polygons as a GeoJSON v-model (select, drag vertices, add from midpoints, delete), with its own control',
        'MMapCluster: many points grouped into M3 count bubbles that split as you zoom in; click or Enter zooms in, cluster-click gives the cluster\'s points, #cluster draws your own bubble',
        'genericAdapter reads base: true + image (a base layer for MMapBaseLayers, with its thumbnail), children and listed: false from a layer\'s metadata, so base maps work with any style',
      ],
      fixed: [
        'Field popups stay on their field instead of closing on scroll: they follow page and container scrolls, browser and pinch zoom, the on-screen keyboard and the field resizing, and close (dropping the field\'s focus) once the field is out of sight. MSelect, MMultiSelect, MAutocomplete, MMultiAutocomplete, MDatePicker, MDateRangePicker, MTimePicker, MColorPicker, MPhoneInput',
      ],
    },
  },
  {
    version: '1.6.0',
    date: '2026-11-23',
    changes: {
      added: [
        'Map: maplibre-gl 6 support (peer ^5 || ^6)',
        'setMapWorker() and MMap\'s workerUrl prop give MapLibre its worker URL; with maplibre-gl 6 under a bundler a map stays blank without it',
      ],
      changed: ['Dependencies updated (Vue 3.5.46, Vite 8.3.8, vitest 5.1, tiptap 3.35, pdfjs-dist 6.5…)'],
    },
  },
  {
    version: '1.5.1',
    date: '2026-11-22',
    changes: {
      fixed: [
        'Form fields: long content in a narrow field no longer runs over the label, the border or the icons. Values stay on one line with an ellipsis (whole value on hover), labels stop before trailing buttons and the outlined corner. MSelect, MAutocomplete, MMultiSelect, MMultiAutocomplete, MTagInput, MTextField, MNumberField, MMaskField, MCreditCardInput, MDatePicker, MDateRangePicker, MTimePicker, MColorPicker, MSearchBar, MPinInput',
      ],
    },
  },
  {
    version: '1.5.0',
    date: '2026-11-22',
    changes: {
      added: [
        'MGantt: gridCollapsed (v-model) hides the task list, with a show / hide button in MGanttControls',
        'MGantt: GanttColumn.hideBelow hides a column on a narrow chart',
        'MGanttControls: Fit everything zooms and scrolls so every task or booking fits the width',
        'MGantt: a tap on a bar shows its card (name, dates, duration, progress)',
      ],
      changed: [
        'MGantt and MResourceTimeline: the list divider has a visible grip, a wider touch area, and a double click restores the width',
        'MGantt on a narrow chart: the default columns show only the name, with a tighter indent',
        'MGanttControls: 48px buttons with a finger',
        'MGantt: names inside bars stay in view while scrolling; drag cursors hold during the gesture; month names abbreviate in narrow header cells',
      ],
      fixed: ['MGantt and MResourceTimeline: dragging with a mouse (readonly bars included) pans the chart instead of starting the browser\'s native drag or a text selection'],
    },
  },
  {
    version: '1.4.4',
    date: '2026-11-21',
    changes: {
      fixed: ['MTabs: the indicator follows the tabs when they resize after mount (e.g. icons before their font loads) and no longer widens the scrollable row'],
    },
  },
  {
    version: '1.4.3',
    date: '2026-11-21',
    changes: {
      fixed: ['MTabs (scrollable): the active tab scrolls into view on mount and whenever it changes, instead of staying hidden off to the side'],
    },
  },
  {
    version: '1.4.2',
    date: '2026-11-21',
    changes: {
      added: [
        'MDatePicker, MDatePickerModal, MDateRangePicker and MDateRangePickerModal: the month title opens a grid of years to jump to (yearRange; years outside min/max disabled)',
        'MCalendarHeatmap: activity per day as a grid of weeks, like a contributions graph',
        'MMeterGroup: several values sharing one bar with a legend, like a phone\'s storage screen',
        'MPhoneInput: phone numbers with a searchable country selector, formatted as typed and bound as E.164 (formatPhone exported)',
        'MTypewriter: text that types itself out and cycles through phrases',
        'MListItem: a #trailing slot on expandable items (its switch or button doesn\'t toggle the item) and an indent prop for the children',
      ],
      fixed: ['MListItem: pressing a button or switch inside a clickable row no longer darkens and reshapes the whole row'],
    },
  },
  {
    version: '1.4.1',
    date: '2026-11-19',
    changes: {
      added: ['MCountdown: a countdown to a date with rolling digits, in boxes or inline, unit names in your language'],
      fixed: ['MSelect and MAutocomplete: the clear button sets the value to null instead of undefined'],
    },
  },
  {
    version: '1.4.0',
    date: '2026-11-17',
    changes: {
      added: [
        'Food and retail: MPosKeypad (cash keypad with change), MOrderTicket (kitchen ticket with an aging timer), MProductConfigurator (variants and extras with a live price), MReceipt (thermal receipt with print())',
        'Travel and events: MSeatMap (cinema, theater, bus or plane seats), MAvailabilityCalendar (stays with nightly prices), MTicket (boarding pass with a tear-off stub)',
        'Finance: MCreditCardInput (card fields with a flipping preview, network detection and Luhn; helpers exported), MCandlestickChart (OHLC in plain SVG), MOrderBook (live market depth)',
        'Real estate: MBeforeAfter (draggable image comparison), MMortgageCalculator (payment, interest and schedule; amortize() exported)',
        'Health: MBodyMap (body regions with severity levels), MOdontogram (dental chart, FDI or Universal), MVitalsChart (vitals flowsheet with normal ranges)',
        'Education: MQuiz (five question types, score and review), MCertificate (printable A4 certificate with signatures)',
      ],
    },
  },
  {
    version: '1.3.8',
    date: '2026-11-07',
    changes: {
      added: [
        'MFlow edgeSpacing: parallel wires from different sources no longer run on top of each other',
        'MFlow: duplicate() and Ctrl+D; getEdgePath(id) to draw a wire elsewhere',
        'Step paths take centerX / centerY for their middle run',
        'MTour interactive: the page stays usable, with a ring that follows the target',
        'MTour v-model:step (the page drives the steps), function targets or none, content / indicator / progress / actions slots',
      ],
      fixed: [
        'MFlow: a focused control inside a node (data-flow-nodrag) lost focus as soon as it was clicked',
        'MFlow: pasting at the pointer put the parts off the grid',
        'MTour: a tour mounted already open wasn\'t positioned',
      ],
    },
  },
  {
    version: '1.3.7',
    date: '2026-11-01',
    changes: {
      added: [
        'MFloorPlan: dragging near the edge of a zoomed-in plan scrolls it, bringing what you drag along',
        'MFloorPlan: undo while drawing takes back the last corner',
      ],
      changed: [
        'MFloorPlan by touch: a finger places a wall\'s corner where it lifts, with the next side following it; tap the last corner to end the wall',
        'MFloorPlan: corners land on the plan\'s edges and corners, and moved walls, zones and decor stop at the edges',
        'MFloorPlan: walls are easier to pick with a finger',
      ],
      fixed: [
        'MFloorPlan: dragging a wall\'s corner with a finger scrolled the page instead',
        'MFloorPlan: zoomed in, one finger now draws walls and zones (two pan)',
      ],
    },
  },
  {
    version: '1.3.6',
    date: '2026-11-01',
    changes: {
      added: [
        'MFloorPlan zoomable: Ctrl + wheel or a pinch zooms, the wheel or two fingers pan, with zoom buttons and v-model:zoom',
        'MFloorPlan backgroundImage: a scanned floor plan under the plan, to trace over',
        'MFloorPlan: a mouse drag on empty floor selects the tables it touches',
        'MFloorPlan transferable: in service, carry a table onto another to move its party (transfer event, canTransfer)',
        'MFloorPlan: resize the selected table by its corner (resizable), stepping by grid squares, subgrid steps or freely (resizeSnap)',
        'MFloorPlan: zones of any shape (polygon tool, double-click an edge for a corner); walls and zones join corners nearby',
        'MFloorPlan overlap: tables on top of each other are outlined while editing (prevent undoes the move)',
        'MFloorPlan seatNumbers and activeSeats, with seat-click',
        'MFloorPlan measure: lengths in meters (or your unit) while editing',
        'MFloorPlan toSVG() / toPNG(): the plan as a picture',
        'MFloorPlan cellSize and tableOrigin: tables kept as a column and a row, or by their corner',
        'MFloorPlan subgrid: walls, zones and decor also stop halfway between the points; arrows move what\'s picked; rotatable takes a list',
        'Doors flip to the other side (FloorDecor.flip)',
      ],
      changed: [
        'MFloorPlan: doors are drawn with their leaf and swing and windows with their pane, cutting the wall',
        'MFloorPlan: a decor item\'s corner handle keeps the opposite corner in place',
      ],
      fixed: [
        'MFloorPlan: resizing a turned door or window follows its own axes',
        'MFloorPlan: grid dots sit on the points things snap to',
        'MFloorPlan: duplicates near the edge stay inside the plan',
        'MFloorPlan: tables no longer slide when the plan zooms',
      ],
    },
  },
  {
    version: '1.3.5',
    date: '2026-11-01',
    changes: {
      added: [
        'MFloorPlan: editable with selectable multiple, a click toggles tables in the selection and a drag moves the table pressed on its own (to arrange the tables being merged)',
        'MFloorPlan tableSnap cell: tables sit in the middle of the grid squares and step a square at a time',
      ],
    },
  },
  {
    version: '1.3.4',
    date: '2026-11-01',
    changes: {
      added: [
        'MFlow edgesReroutable: drag the grips on a selected step edge\'s segments to lay it out (kept in edge.route, square as nodes move)',
        'MFlow edgeBranching \'junction\' and the branch event: a branch leaves from the point you grabbed, to split the edge at a junction of your own, as in Logisim',
        'MFlowHandle position \'auto\': each edge leaves on the side facing its other end (an edge can pin it with sourcePosition / targetPosition)',
        'useFlow change() for several edits as one undo step, and getEdgeAt() for the edge under a point',
        'FlowNode gridOffset: snap a node by its middle (or any point) instead of its corner',
      ],
      changed: [
        'MFlow: a tap on a handle selects its node',
      ],
      fixed: [
        'MFlow: a pinch that starts on a node no longer selects it',
      ],
    },
  },
  {
    version: '1.3.3',
    date: '2026-11-01',
    changes: {
      fixed: [
        'MFloorPlanInspector: width and height (and name and seats) stack in a narrow inspector instead of cutting their numbers',
      ],
    },
  },
  {
    version: '1.3.2',
    date: '2026-10-31',
    changes: {
      added: [
        'MFloorPlan dragMerged: a merged table moves with its whole merge; rotatable to hide the rotate handle',
        'MFloorPlanToolbar: an empty tables list hides Add a table, for apps that create tables through their API',
      ],
    },
  },
  {
    version: '1.3.1',
    date: '2026-10-31',
    changes: {
      added: [
        'Floor plan components: MFloorPlanToolbar and MFloorPlanInspector to arrange a room (add tables from your presets and decor of any kind, edit what is picked, with slots for fields of your own), and useFloorPlan for controls of your own',
        'MFloorPlan: tables joined from across the room are drawn as their groups joined by a line, not one box over the tables in between; by touch, hold a table to add it to the selection',
        'MFloorPlan: undo and redo, zones resized by any corner, decor resized and turned, tables turned by a handle, wall corners added and removed, Delete and Ctrl+D; decor kinds of your own and slots to draw decor, zones, merges and anything over the plan; pick tables in service and merge them, with a rule to refuse (two open bills); colors you can restyle',
        'MDrawCanvas backgroundImageBox: place a photo to trace on an endless canvas, at its size; fitting the view takes it in',
      ],
      changed: [
        'MFlow: the browser\'s context menu (and a phone\'s long-press menu) no longer opens on the canvas, where it got in the way of selecting; your own menu still can (nativeContextMenu brings the browser\'s back)',
      ],
      fixed: [
        'The FloorArea, FloorWall and FloorDecor types are exported',
        'MDrawCanvas and MFloorPlan take your own position, background and corners (absolute inset-0 used to lose to their defaults)',
        'MPdfViewer: the picked color in the annotation toolbar no longer looks jagged in Firefox',
      ],
    },
  },
  {
    version: '1.3.0',
    date: '2026-10-31',
    changes: {
      added: [
        'Media components (from /media): MVideoPlayer, a video player after Media3\'s, with subtitles, chapters, gestures (double tap to skip, hold for 2×), keyboard shortcuts, full screen, picture in picture and HLS; it can also play anything you draw, over a clock',
        'MAudioPlayer: a mini player card or a full player with shuffle, repeat, speed and volume',
        'useMediaPlayer: the state and controls of an audio or video element (or a clock) for a player of your own, with the lock screen\'s media controls',
        'PDF components (from /pdf): MPdfViewer, a PDF viewer with search, thumbnails, the outline, zoom and pinch, and annotations you keep as JSON: highlights, notes, drawings in four widths, and an eraser you drag (or your stylus\'s eraser end)',
        'usePdf: load a PDF for a viewer of your own, with thumbnails and a search through the whole document',
        'Flow components (from /flow): MFlow, a node editor for workflows, automations and org charts. Drag nodes, connect and disconnect them, pan and zoom (pinch on touch, then keep panning with the finger left on), select several, undo and redo, copy and paste, group nodes, drop a loose node onto a connection to put it in between (the rest moves along to make room), and lay everything out automatically as a tree or in layers',
        'MFlowNode, MFlowHandle, MFlowControls and MFlowMinimap: the default node, connection points for nodes of your own, the zoom and undo toolbar (with a delete button while something is selected, for phones), and an overview map. Round vertices built in, and edges you recolor, thicken, dash or animate without drawing them yourself',
        'MFlow edgeBranching and pathType: drag from a wire to branch it to another node, as in a circuit editor (off unless you turn it on); edges you draw yourself can be routed in right angles and are clicked along what they draw',
        'useFlow: control a flow from inside it (fit the view, center on a node, add or remove nodes, lay it out, undo), and drag nodes in from a palette of your own (with a mouse or a finger)',
        'parseDot, parseMermaid, toDot and toMermaid: open a Graphviz or Mermaid diagram in MFlow, laid out for you with its clusters and subgraphs as groups, and save what you drew back as text',
        'Gantt components (from /gantt): MGantt, a Gantt chart with phases, milestones and dependencies you drag, resize and link, that reschedules what depends on a task as you move it, shows the critical path and the baseline, and zooms from hours to years (pinch on touch)',
        'MResourceTimeline: people, tables or rooms in rows with their bookings along the time, for shift rotas and reservations; drag bookings to another time or person, add them by dragging across empty time, and see overlaps',
        'MGanttControls and useGantt: the zoom, today and undo toolbar, and the chart\'s controls from inside it; scheduleTasks and criticalPath to plan without the chart; import and export CSV, JSON and Microsoft Project files',
        'Drawing components (from /draw): MDrawCanvas, a canvas to sketch and write on with pens that follow a stylus\' pressure, an eraser that cuts strokes (and the pen\'s eraser end), shapes, text, a lasso to move and scale, layers and undo; endless or in pages with lines, grid or dots; fingers only pan and zoom once a stylus is used; export as SVG or PNG',
        'MDrawToolbar, MDrawLayers and useDrawing: the tools, colors (any, with a color picker), sizes and undo toolbar, the layers panel, and the canvas\' controls for tools of your own',
        'MFloorPlan: a floor plan of tables for a restaurant or an event: arrange them by dragging, then run service with each table colored by a status of yours, with chairs, a badge and merged tables; draw the room around them with zones, walls, doors, windows and more',
        'MImageCropper: crop a picture to a frame you drag and resize, at an aspect or free, square or round for avatars; rotate, flip and export it as a file',
        'MIconButton iconSize: set the icon\'s size yourself',
        'MTextField, MNumberField, MMaskField and MTagInput: focus them and select their text from code (focus, select, setSelectionRange)',
      ],
    },
  },
  {
    version: '1.2.2',
    date: '2026-10-23',
    changes: {
      added: [
        'createM3UI storagePrefix: apps on one domain under different paths (example.com/admin, example.com/shop) keep their own theme, palette and recent colors instead of sharing them',
        'useConfetti duration: a rain or a fountain that keeps going as long as you say, or until you stop it',
        'useFireworks: rockets that burst the classic way, sparks trailing streaks that fall as they fade, or into rings, hearts and flowers',
        'useReactions: an emoji or icon floats up swaying, like reactions over a live stream',
        'v-sparkle: stars twinkle over an element to draw the eye to something new, always or on hover',
      ],
      changed: [
        'MSlider: a dragged thumb follows your finger smoothly instead of jumping from step to step, and settles on its step when you let go (with stops it still snaps)',
      ],
      fixed: [
        'Filled multiline MTextField: text scrolled up stays below the label instead of running behind it',
      ],
    },
  },
  {
    version: '1.2.1',
    date: '2026-10-22',
    changes: {
      fixed: [
        'MSegmentedButton fills the width it is given, in a column or with w-full, instead of leaving an empty bordered gap',
      ],
    },
  },
  {
    version: '1.2.0',
    date: '2026-10-22',
    changes: {
      added: [
        'MPullToRefresh gives you its scrolling element and scrollTo() through a template ref, for a back-to-top button or a "new posts" pill',
        'MProgressBar and MCircleProgressBar take any color for the bar and its track, like white bars over a photo',
        'MRichTextEditor can fill a fixed height, like a mail composer, scrolling its text inside (fill)',
        'MCarousel and MSimpleCarousel can be focused from code, so the arrow keys work as soon as one opens',
        'Menu items can show any icon: a rotated one, a color swatch, an avatar (#icon slot)',
        'MNavigationDrawer can keep one group open at a time (accordion)',
        'MIconButton takes a color: a role or any CSS color, like white over a video or a translucent black circle',
        'MSkeleton takes a corner radius (radius) to match what is loading',
        'MOverlay can close on Escape, lock the page scroll and play your own transition, enough for full-screen viewers',
        'MButton and MIconButton take a contentColor for the label or icon, like a neutral text button or dark text on a white button',
        'MSearchField, new: a rounded search box that filters a list or grid in place, with a clear button and Escape to clear',
        'Text areas that grow as you type, up to a number of rows: MTextField autoGrow, and useAutoGrow for your own (a chat composer)',
        'useThemeTokens: the theme\'s colors as plain strings for canvases and maps, always current',
        'MChart colors your series from the theme when you don\'t give them colors, and they follow it (colors prop to pick the order)',
        'Bottom and side sheets close with Escape',
        'MTimeline takes custom content in every part (dots, titles, an opposite column, whole entries), and can run horizontally',
        'v-reveal and useScrollReveal: elements fade or slide in as you scroll to them, cascading through lists',
        'Swipe right to go back in MMenu and MContextMenu push submenus',
        'MNavigationDrawer collapsedLabels: labels under the icons when collapsed, like a navigation rail, and badges on the icons',
        'useThemeTokens live option: a canvas can fade along with the page when the theme changes',
        'v-state-layer: the M3 hover, focus and pressed tint on any element',
        'v-tooltip: a quick plain tooltip on any element from a string',
        'v-focus-ring: the M3 focus ring on keyboard focus for your own elements',
        'v-scroll-elevation: your own header changes color once the content scrolls under it',
        'v-long-press: run a function when an element is pressed and held',
        'v-swipe: run a function when an element is swiped, without blocking the page scroll',
        'v-click-outside: close your own panels when a press lands outside them',
        'v-skeleton: the real element becomes its own loading placeholder',
        'MMap transformStyle, to edit a style before it loads',
        'MMapLayers, MMapBaseLayers and MMapFilter in a panel beside the map, through a map prop',
        'MTimeline progress: done, current and pending steps, like an order being tracked',
        'MTimeline groups: headers like Today and Yesterday over runs of entries',
        'MTimeline animates new entries in and moves the rest along',
        'MTimeline limit: show the first entries and a button for the rest',
        'The directives are typed in templates, and render their look on the server too',
        'viewportFromHeaders: server rendering picks a layout for the device on a first visit',
      ],
      changed: [
        'MNavigationDrawer opens the group of the selected item on its own, so the page you land on shows where it is in the menu',
        'MSegmentedButton and MButtonGroup type their v-model after the options (TypeScript only)',
        'The alternating MTimeline draws its line in each entry\'s color',
        'MMenu and MContextMenu push submenus grow or shrink smoothly to the new level and slide between levels the M3 way',
        'MMenu and MContextMenu push submenus have a cleaner back header: an arrow and the submenu title, then a divider',
        'MMap keeps the layers you added when its style changes (keepLayers)',
        'The alternating MTimeline folds into one column when it is narrow',
      ],
      fixed: [
        'MPullToRefresh remembers how far you scrolled when its view is kept alive and comes back',
        'Classes that size or round an MSkeleton (w-40, aspect-video, rounded-xl) now apply',
        'Classes and attributes given to MOverlay now apply',
        'Escape in a menu inside a dialog closes just the menu',
        'MChart follows contrast and custom palettes too, and never keeps half-faded colors after switching the theme',
        'Escape closes only the topmost thing: a select\'s list, a tooltip, the lightbox or the command palette inside or over a dialog no longer closes the dialog too',
        'MTimeline lines show in every color and reach the next dot',
      ],
    },
  },
  {
    version: '1.1.4',
    date: '2026-10-21',
    changes: {
      added: [
        'MContainerTransform, new: whatever you tap (a card, a list item, an avatar, a FAB) grows into the view it opens, full screen or as a centered panel, and shrinks back, Material\'s container transform. useContainerTransform opens one detail from a whole grid or list',
        'MToolbar collapses like Material 3\'s floating toolbar: into its FAB, which grows, or down to a button in the middle between new leading and trailing slots. Optionally as the content scrolls (collapseOnScroll)',
        'MIconButton iconFilled draws the icon filled without making the button a toggle, for media controls',
        'MContainerTransform can open anywhere you place it with your own classes (a chat window in a corner, a side sheet), with or without a scrim',
        'Full-screen MDialog can draw its own top bar in any colors (bare)',
        'MButton iconFilled draws its icon filled',
      ],
      changed: [
        'A FAB next to MToolbar is sized and colored by the toolbar, as in Material 3, and its label names it instead of making it extended',
        'MAnimatedNumber shows dollar-sign currencies with their country in any language: AR$ for Argentine pesos, MX$ for Mexican pesos, US$ for US dollars',
        'Range MSlider: a handle can no longer pass the other, so you always get [low, high], and each handle can be reached and moved from the keyboard on its own',
        'MSlider\'s keyboard focus ring takes the slider\'s color',
        'Lists work fully from the keyboard: a selectable list moves with the arrows and selects with Enter, clickable rows can be reached with Tab and pressed with Enter',
        'The expanded navigation rail grows to fit its longest label (up to 360px) instead of cutting it',
        'MContainerTransform closes with Android\'s back',
      ],
      fixed: [
        'MSlider no longer leaves the end dot floating next to the handle when the value is almost at the end of the track',
        'Range MSlider: tapping beside two overlapping handles moves the one on that side',
        'Expandable MListItem can be opened and closed from the keyboard',
        'Classes given to MDialog, like a background color, now apply to it',
      ],
    },
  },
  {
    version: '1.1.3',
    date: '2026-10-20',
    changes: {
      added: [
        'MListGroup splits a list into groups: in a segmented list each one is its own rounded card of items, set apart from the rest, with an optional title, like a settings screen',
        'MSparkline: a small line, area or bar trend chart for next to a number, with no chart library, that springs to new data and can follow the pointer',
        'useConfetti: a burst of confetti in Material 3\'s expressive shapes and your theme\'s colors, from a click, an element or raining from the top, for the end of a flow',
        'MAnimatedNumber: numbers, clocks and timers whose digits roll to their new value, in any format (dollars, euros, pesos, percent, units, compact numbers, times)',
        'MScheme colors a part of your page with its own scheme: from a color, from the dominant color of a photo (Material You\'s content color), or from one of the palettes, while the rest keeps your theme. seedFromImage() reads a photo\'s color, the same way Android reads a wallpaper\'s',
      ],
      changed: [
        'Icons are no longer read aloud by screen readers, which used to say their names ("arrow_drop_down", "close") everywhere. MIcon takes a label for an icon that means something on its own',
      ],
      fixed: [
        'Buttons that show only an icon (clear, close, remove, previous and next, expand) now have a proper name for screen readers, in your app\'s language',
        'MSelect and MAutocomplete are announced as a list of options, with the selected one; MMultiSelect is named by its label',
        'MSelect and MMultiSelect no longer show the browser\'s white or black ring when you move through them with the keyboard: they show Material 3\'s focused field instead',
      ],
    },
  },
  {
    version: '1.1.2',
    date: '2026-10-20',
    changes: {
      fixed: [
        'Server-rendered pages (Nuxt) with a dialog open on load work again: since 1.1.0 they failed with a server error',
      ],
    },
  },
  {
    version: '1.1.1',
    date: '2026-10-20',
    changes: {
      added: [
        'A new example, Recipes: a cooking app that shows off Material You\'s content color, where every dish paints its card and its page in its own colors. Dishes cut into expressive shapes, recipes that scale with servings, a full-screen cook mode with timers, saved dishes and a merged grocery list',
      ],
      fixed: [
        'MShape takes the position you give it: a shape set to absolute (behind an icon, say) could sit in the flow instead and push its neighbors down',
        'Large MShape shapes have smooth outlines again instead of slightly wobbly ones',
      ],
    },
  },
  {
    version: '1.1.0',
    date: '2026-10-20',
    changes: {
      added: [
        'MBottomSheet can open partially expanded (partial) and be dragged up to the full screen, by its handle or its content, which scrolls once it\'s expanded; v-model:expanded follows the state, and squareCornersWhenFull squares its corners when it fills the screen',
        'MBottomSheet takes a maxHeight: past it the content scrolls inside the sheet',
        'MSeekBar, a seek bar for audio and video players: what\'s buffered, chapters, elapsed and total or remaining time, and a preview of the time (or a frame of your own) above the pointer. Scrub and seek on release or live, in the M3 slider look, a thin video line or Android\'s wavy style',
        'MMapControl can expand in place: a button that grows into a panel of your own (a layer list, a style picker, filters), with its size springing open and closed and the controls around it moving along',
        'MDialog bare: the dialog\'s box, scrim, Escape and scroll lock with your own content filling it edge to edge',
      ],
      changed: [
        'The date, range and time picker dialogs are built on MDialog: they look the same, fit narrow screens and are announced as dialogs',
        'The picker dialogs speak your app\'s language: OK, the input toggle and AM/PM are translated, and the date text field follows your locale\'s date order',
        'The map\'s attribution is now an M3 info button that opens into a pill with a spring, instead of MapLibre\'s',
        'MBottomSheet\'s fullHeight is deprecated in favor of max-height="92vh"',
        'A sheet flicked back after a long drag stays open instead of closing',
      ],
      fixed: [
        'Dialogs stacked over each other: Escape closes the top one only, and closing it no longer lets the page scroll under the others (also for selects and pickers opened from a dialog)',
        'The date pickers no longer skip a month when moving on from the 31st',
        'Dialogs are announced as dialogs by screen readers',
        'A map pin now lands exactly where you click (it sat about 20px above), and popups point right at their spot',
        'MMenu no longer opens off screen on a phone: when it doesn\'t fit on the side its align asks for, it opens on the other side or against the screen edge, and its submenus do the same',
        'MContextMenu opens on the other side of your finger or pointer when it doesn\'t fit, instead of sliding under it, and a long one scrolls instead of running off the screen',
        'MSplitButton\'s menu and the date, date range and time pickers no longer run off the edge of a phone screen either, and open above their field only when they really don\'t fit below',
        'On a phone, MTooltip now shows on a long press instead of on every tap (where it used to get stuck on screen), and a long press doesn\'t also tap the button',
      ],
    },
  },
  {
    version: '1.0.3',
    date: '2026-10-19',
    changes: {
      added: [
        'A new example, Orvian: a public map viewer rebuilt on MMap over a made-up town, with its layers in groups with legends, base maps, click and hover info, place search and measuring',
        'MMap, a MapLibre map with M3 controls that follow your theme, markers and popups with your own content, GeoJSON drawn in the theme\'s colors and your own controls (install maplibre-gl, import from /map)',
        'MMap reads your map server\'s style conventions and builds the UI for them: a layer list with groups, opacity and legends, a base map switcher, click-to-identify with formatted data and info on hover. Ready for the Orvian viewers\' conventions (MVT Server), or any style through your own adapter',
        'The map\'s controls show the library\'s tooltips instead of the browser\'s',
        'MMap tools: measure distances and areas (editable, deletable one by one, theme-colored labels), filter a layer by a property\'s values, and search places with Nominatim or your own geocoder',
        'Server-rendered apps can render with the user\'s theme, palette and contrast: createM3UI keeps them in cookies with cookies: true and takes what the server read as initialState, so a theme toggle or a palette picker shows the right choice from the first paint, without ClientOnly. The Nuxt module does it for you',
        'Editors autocomplete the palette names wherever you set one (createM3UI, useColorPalette().set(), the Nuxt module\'s options), through a new PaletteId type',
        'Server-rendered pages remember the user\'s window size too, so adaptive layouts like MNavigationSuite show the right navigation (a rail on a desktop) from the first paint on their next visit',
      ],
      fixed: [
        'A collapsed extended MFab no longer shows its label for a moment on server-rendered pages',
        'The large extended MFab centers its icon when collapsed',
        'Leaving a page with an MMap no longer throws from its markers, layers and tools',
        'An MLightbox open when a server-rendered page loads no longer breaks hydration',
        'A theme kept only in a cookie (or set by your server) is applied instead of being reset',
      ],
    },
  },
  {
    version: '1.0.2',
    date: '2026-10-19',
    changes: {
      added: [
        'A new example, Flick: a video site whose videos really play, each one a live shader, with a player that seeks with previews, changes speed and quality and goes theater or full screen, comments, a mini player you swipe away, vertical Shorts, channels, search and your playlists',
        'themeInitScript(), a small script for the <head> of server-rendered pages that sets dark mode, the palette and the contrast before the first paint, so there\'s no flash of the default theme',
        'createM3UI takes isHydrating for server-rendered apps, so the adaptive layouts (MNavigationSuite, MListDetail, MSupportingPane) hydrate the server\'s page without mismatches and then adapt to the screen',
      ],
      fixed: [
        'The library works with server-side rendering (Nuxt, Vite SSR): importing it on the server crashed because it read localStorage and the page while loading',
        'MShader applies a new pixel-ratio right away instead of on the next resize, so it works as a quality setting. Its page lists the uniforms it declares for you',
        'The API reference for AI agents (dist/API.md, llms.txt) no longer cuts descriptions short where they mention an event like @debounced or @click',
      ],
    },
  },
  {
    version: '1.0.1',
    date: '2026-10-17',
    changes: {
      added: [
        'The modal MNavigationDrawer can be swiped closed toward its edge, from any side; on top and bottom the list scrolls first and the drawer follows once it reaches the end. Turn it off with swipe-enabled=false. Its page has a demo of both',
      ],
      changed: [
        'The modal MNavigationDrawer opens and closes with Material 3\'s springs, with a slight bounce, and stays smooth on phones',
        'Bottom and side sheets, the dismissible navigation rail, menus, context menus and MTransition open and close more smoothly on phones',
        'MSearchBar is flat, with no shadow, like the search bars in Google\'s own apps; its color sets it apart',
      ],
      fixed: [
        'Dragging MBottomSheetScaffold and pulling MPullToRefresh no longer stutter on 120Hz phones',
      ],
    },
  },
  {
    version: '1.0.0',
    date: '2026-10-17',
    changes: {
      added: [
        'MBottomAppBar, new: Material 3\'s bottom app bar, with actions and a FAB at the bottom of the screen, and the shorter flexible bar of Material 3 Expressive with its actions spread out. It can hide while you scroll down and come back when you scroll up. Its page has demos of all three',
        'Extended FABs come in Material 3 Expressive\'s small, medium and large sizes, with bigger labels, and can collapse to a plain FAB (expanded=false), for example while the page scrolls. The MFab page has a demo',
        'MNavigationRail has a dismissible modal (modal hide-on-collapse): no rail on screen until you open it, then it slides in from the edge and you can swipe it away. Its page has a demo',
        'MBottomSheetScaffold, new: Material 3\'s standard bottom sheet, which stays on screen over the bottom of your content, peeking out until you drag it up, like the list of places over a map. Its page has two demos',
        'MTopAppBar can react to scrolling: change color, hide while you scroll down and come back when you scroll up, or collapse from medium/large to the small bar. It also has Material 3 Expressive\'s flexible medium and large bars, with bigger titles, and a subtitle. Its page has demos',
        'MAppBarWithSearch, new: Material 3\'s app bar with a search bar in place of the title, or just the search field floating over the content. It changes color and can hide as you scroll. MSearchBar also has a contained full-screen search, where the field keeps its pill shape. Both pages have demos',
        'MChip has Material 3\'s four chips: assist chips for actions, filter chips that toggle with a check (and can open a menu), input chips with an avatar and a remove button, and suggestion chips, most of them also elevated. Chips you already use don\'t change. Its page has a demo of all four',
        'Material 3\'s motion tokens for your own animations: easing curves as Tailwind classes (ease-emphasized and friends), durations as CSS variables, and the Standard and Expressive springs with useSpring, the same spring the components use. See the new Styles → Motion page and the useSpring page, both with examples',
        'Contrast levels: every palette now comes in medium and high contrast too, light and dark, like Android\'s accessibility setting, or following the device\'s own "increase contrast". Try it in the palette menu at the top of this site; the Palettes page shows how to turn it on',
      ],
      changed: [
        'An MFab inside an MBottomAppBar takes the bar\'s secondary color and lies flat on it',
        'The remove button on a chip is read out in your app\'s language instead of always in Spanish',
        'Switching theme, palette or contrast animates smoothly in Chrome, Edge and Safari too, with every color on the page changing together (the top bar and buttons used to lag behind). Firefox looks the same as before',
        'llms.txt and llms-full.txt for AI agents now include the Setup, i18n and Styles pages (palettes, colors, typography, shapes, motion), each also as its own Markdown file, plus contrast, seed colors and the motion tokens in the setup and token lists',
        'Scrollbars show again in Chrome, Edge and Safari, thin and in the palette\'s colors, instead of being hidden everywhere. Navigation drawers, rails, tabs and carousels keep theirs hidden, and a new scrollbar-none class hides one in your own markup',
      ],
    },
  },
  {
    version: '0.9.3',
    date: '2026-10-17',
    changes: {
      added: [
        'v-ripple, the first directive: the Material 3 press ripple on any element of your own, like cards, list rows or tiles, in any color. It has its own page in the new Directives section',
        'rippleColor on MButton, MIconButton, MFab, MSplitButton, MToggleButton and MButtonGroup: any color for the press ripple',
        'Icon toggle buttons: give MIconButton v-model:checked and it fills its icon, takes the selected colors and changes shape when checked; checkedIcon swaps the icon (play and pause). MIcon has a filled option too. Both pages have demos',
        'MTimeScroll, new: Material 3 Expressive\'s scrolling time picker, an hour wheel and a minute wheel with an AM/PM toggle, in 12 or 24 hours',
        'MTimePickerModal can use those scroll wheels instead of the clock: mode="scroll", with the button at the bottom switching to typing the time. Its page has a demo',
        'Three rounder corner sizes from Material 3 Expressive (rounded-lg-increased, rounded-xl-increased and rounded-xxl, 20, 32 and 48px), shown with the whole scale on the new Styles → Shapes page',
        'Menu items can be choices: selected for one option of several (it closes the menu) and v-model:checked for on/off settings (the menu stays open). They take a tinted, rounder look and a check slides in. The MMenu page has a demo',
        'MTabs can put the icon beside the label in a shorter tab (iconPosition="leading"), or above it on secondary tabs (iconPosition="top"). The Tabs page has demos of both',
      ],
      changed: [
        'The docs have Composables and Directives sections next to Components. Every composable has its own page now, with demos: useTheme, useColorPalette, useLocale, usePageProgress, useDebounce and useFieldBg are new, and useToast, useNotification, useWindowSizeClass and useDevice moved there (their old addresses still work)',
        'Secondary tabs with icons are a little narrower (16px of padding on each side instead of 24px), as in Material 3',
        'Palettes is split in two: Palettes keeps choosing, generating and writing palettes, and the new Colors page lists every color role with its CSS variable and Tailwind classes, and how to use them in your own markup',
      ],
      fixed: [
        'MScrollField kept scrolling back and forth after a flick on a wheel with few items, and stopped flicks short on the others',
      ],
    },
  },
  {
    version: '0.9.2',
    date: '2026-10-16',
    changes: {
      added: [
        'On phones the browser bar can follow the palette: createM3UI({ themeColor: \'surface\' }) keeps it in sync, and this site uses it (in light mode; Android browsers keep their own dark bar in dark mode)',
        'Dynamic color: give the library one color and it builds the whole palette from it, light and dark, the way Android themes apps from your wallpaper. Try it with “Your own color” in this site\'s palette menu or on the palettes page; the palette builder now uses the same algorithm',
        'An emphasized version of every type style (text-title-large-emphasized and so on), heavier for text that should stand out. The typography page shows both',
        'A fifth elevation level (shadow-elevation-5), and MBox takes elevation 4 and 5',
        'Fixed color roles (primary-fixed and the like), colors that stay the same in light and dark, in every palette. The palettes page lists them',
        'MDragHandle, new: the Material 3 handle you drag to resize panes, which grows while you hold it. MSplitter now uses it and can be moved with the keyboard too',
        'MTransition, new: Material 3\'s transitions between views, sliding for back and forward navigation and fading for switching tabs. Its page has demos of both',
        'MScrollable can show Material 3\'s thin scroll indicator instead of the browser\'s scrollbar: it appears while you scroll and fades out after. Its page has a demo',
        'MSwipeToDismiss, new: swipe content left or right to dismiss it, with actions behind it, like archiving or deleting a message',
        'MScrollField, new: a wheel to pick a number or option by scrolling, like the hours and minutes of a time. Its page has time, year and unit demos',
      ],
      changed: [
        'MButtonGroup buttons change shape as you use them: in a standard group the selected one squares off and the one you press grows a little, pushing its neighbors aside; in a connected group the inner corners tighten while pressed and the selected button becomes a pill',
        'Lists follow Material 3 Expressive: clickable items round their corners as you hover, press or select them, and segmented lists sit 2px apart with rounded corners only at the ends of each group. The MList page has a demo',
        'MColorPicker and MColorPickerModal were redesigned: swatches that turn into a circle when selected, thick hue and opacity sliders, a preview of the original color next to the new one, HEX, RGB and HSL fields, recent colors, an eyedropper where the browser supports it, an optional opacity slider and full keyboard control. The dropdown picker now updates as you drag. Their pages have new opacity demos',
      ],
    },
  },
  {
    version: '0.9.1',
    date: '2026-10-16',
    changes: {
      added: [
        'An API reference for AI coding agents: the package ships dist/API.md with every component\'s props, events, slots and types, and this site publishes llms.txt, llms-full.txt and a Markdown version of every component page (add .md to its address). Editors now show a description for every prop on hover',
        'A new example, Photo editor: a menu bar, right-click menus and toolbars around a canvas editor, with light and color adjustments, filters, crop and straighten, layers you paint, write and put stickers on, an undo history and export',
      ],
      fixed: [
        'Toasts and notifications now use the language you give createM3UI, and the notification close button has an accessible name',
        'MHotkeys shortcuts with Ctrl or Cmd now fire; before, only single keys worked. Its page also lists the combos the browser keeps for itself',
      ],
    },
  },
  {
    version: '0.9.0',
    date: '2026-10-16',
    changes: {
      added: [
        'MScheduler shows events that last all day or several days as bars across an all-day row, places events to the minute, puts overlapping ones side by side, and marks the current time. You can open it on any date, start weeks on Sunday, change the hour height and draw your own event content. Its page has new demos, including adding multi-day events',
        'MDialog sizes take any CSS value too, like 420px or min(90vw, 40rem), not only a Tailwind class. Its page has a demo of both',
        'A new example, Travel: a trip app to find places and plan getaways, with full-screen stories, a hero carousel and rows of destinations to swipe through, destination pages, a planner with dates and interests, a day-by-day itinerary, and a boarding pass you check in to',
        'MCarousel comes in all four Material 3 layouts: multi-browse, uncontained, hero and full-screen, horizontal or vertical. It follows the current item with v-model, takes your own content per item, and its page has a demo of each',
      ],
      changed: [
        'MEmojiSelector was rebuilt: every emoji up to Emoji 15.0, search by name in your language (and English), recently used emoji first, skin tones on a long press or right click, a preview with each emoji\u2019s name, and full keyboard navigation',
        'MLightbox was rebuilt and is in beta: swipe between photos with the next one already in view, zoom with a double tap, a pinch or the wheel, drag a photo down to close, and watch it grow out of the picture you tapped and shrink back into it. Tapping the photo hides the bars, and a slot adds your own buttons to the top bar',
        'MCarousel was rebuilt to work like the real Material 3 carousel: items grow and shrink smoothly as you drag, flick, scroll with a trackpad or use the arrow keys, and it no longer jumps or stutters. It drops its arrows and autoplay, which aren’t part of the Material 3 carousel (MSimpleCarousel still has them), and itemWidth is now itemSize',
      ],
      fixed: [
        'MTerminal now changes colors with the theme and the color palette, instead of keeping the ones it opened with',
        'Dialogs, sheets, date and time pickers, the command palette, spotlight search, tours, the lightbox, the modal navigation drawer and loading overlays now animate in even when they open the moment they appear on the page',
        'MCodeEditor, MJsonEditor and code in MMarkdown: lines now have the more relaxed spacing they were meant to have, instead of a tighter default that slipped through',
        'Palettes you pass in createM3UI({ customPalettes }) now show up in useColorPalette().palettes, so palette pickers built from that list include them. Before, the option did nothing. The Color Palettes page shows how',
        'A class, style, id or other attribute you put on MMenu, MContextMenu, MTooltip, MFab, MSplitButton, MLightbox, MBarcode, a fullscreen MLoadingOverlay, MNavigationDrawer or MNavigationRail was ignored. It now applies, for example to place a FAB with class="fixed bottom-4 end-4"',
      ],
    },
  },
  {
    version: '0.8.8',
    date: '2026-10-14',
    changes: {
      added: [
        'A new example, Music: a streaming app whose songs really play (they are generated live in your browser), with home shelves, search, albums, artists, your library and playlists, a queue you reorder by dragging, and a full-screen player with a visualizer',
        'A new example, Plaza: a social feed that refreshes when you pull and loads more as you scroll, with stories that turn like a cube, posts with photos and polls, double-tap to like, an endless photo wall, profiles, replies, notifications and a composer with a character ring',
        'A new example, Forge: a code hosting site that browses the real source of these examples, with a file tree beside the code, rendered READMEs, edits you commit or propose as pull requests with a diff, issues with labels and comments, a merge box, and CI runs with live logs in a terminal',
        'A new example, Mail: an email client with folders, labels and search, conversations with attachments, bulk actions you can undo, snooze, swipe to archive and pull to refresh on phones, a rich-text composer with scheduled send, contacts that write back, and Gmail-style keyboard shortcuts',
      ],
      fixed: [
        'MNavigationRail and MNavigationSuite: a regular or extended FAB in the rail no longer pokes out past its top and left edges',
        'MPagination showed its texts in Spanish (“1-10 de 25”, “Página 1 de 3”) whatever your language. They now follow the app’s locale, in English by default, with translations for all bundled languages',
        'MPullToRefresh: with a mouse, clicking something at the top of the list (like a row or a link) now works. Before, it did nothing while the list was scrolled all the way up',
      ],
    },
  },
  {
    version: '0.8.7',
    date: '2026-10-14',
    changes: {
      added: [
        'A new Examples section: complete apps that open full screen, outside the docs, each with its source on GitHub. The first one is a Desktop: icons, a taskbar with a start menu and clock, and nine apps in real windows (files, notes, tasks, calendar, music, calculator, a terminal that drives the desktop, and settings for theme, palette and wallpaper). It replaces the old Layouts and Apps example pages',
        'A second example, Chat: a messaging app with search and filters, unread counts, photos you can attach and browse in a lightbox, voice notes, emoji, and contacts that read, type and record audio back. One pane on phones, side by side on wide screens',
        'A third example, Dashboard: store analytics with key numbers and trends, revenue over time against the previous period, sales by channel and country, and order and customer tables with search, sorting, selection and CSV export. The date range drives everything, and Ctrl+K opens a command palette',
        'A fourth example, Store: a home-goods shop from browsing to checkout, with a hero carousel, filters beside the grid (in a sheet on phones), product pages with a gallery and reviews, a cart with coupons, and a four-step checkout with validated forms that ends with a paying animation, confetti and a receipt',
        'MWindow can be maximized (button or double-click on the title bar) and dragged back out of it, and with the new snap prop it snaps to the top or a side of its container like on a desktop, with a preview of where it will land (in a top corner it snaps to that side). With offscreen, windows can be pushed partly off the edges of their container, like on a desktop. Its page has new examples: a desktop with a taskbar, snapping two windows side by side, an editor that shows more when maximized, and a picture-in-picture video',
        'MTransferList rows can now have your own design: the new item slot replaces the icon and text (keeping the checkbox), or draws the whole row with bare, for example as cards. Buttons inside a row work on their own, so rows can carry controls like a quantity stepper. Its docs page has three new examples: people with avatars, an order with quantities and a home screen widget picker',
        'Adaptive layouts from Material 3, each with its own page in Layout and demos you can switch between phone, tablet and desktop: MNavigationSuite (a bottom bar on phones that becomes a rail on tablets and desktops), MListDetail (list and detail side by side on wide screens, one at a time on phones), MSupportingPane (a supporting pane beside the main content, or below it or in a bottom sheet on phones) and useWindowSizeClass (M3\'s compact to extra-large size classes for the window or any element)',
        'MNavigationRail, MShortNavigationBar and MNavigationSuite items can be links: give them a to and they work with vue-router (or as plain links without it), including middle-click to open in a new tab. The MNavigationSuite page has a demo that navigates between the adaptive layout pages',
        'MShortNavigationBar items can be disabled: dimmed and not selectable, with a new example on its page. MNavigationSuite\'s disabled items now work in its bottom bar too, not only in the rail',
      ],
      changed: [
        'MWindow looks more like a desktop window: the one in front has a stronger title bar and shadow while the others step back, the title bar buttons are larger with hover and focus feedback and screen reader labels, and windows animate when they open, close, minimize and while dragged',
        'MBottomSheet and MSideSheet now slide in when they open (before, they only faded in) and slide out quickly when closed, with Material 3\'s spring motion. Dragging one and letting go continues smoothly from your finger: it closes if you pulled far or fast enough, otherwise it settles back',
      ],
      fixed: [
        'MChart now recolors its axes, legend and tooltips when you switch palettes, not only when you switch between light and dark',
        'MTransferList: moving all items across no longer makes the rows briefly pile up on top of each other as they fade out of their pane',
      ],
    },
  },
  {
    version: '0.8.6',
    date: '2026-10-13',
    changes: {
      added: [
        'MKanban cards can have their own clickable parts: buttons and links inside a card no longer open it, and any other element can opt out with a data-kanban-action attribute. The issue tracker example uses it to change a ticket\'s type, priority and story points right on the board, and to copy its key',
        'A Jira-style issue tracker example on the MKanban page: tickets with type, priority, story points and assignee, sprint progress and filters, and a side sheet with the full issue (status, assignee, subtasks, comments) that opens when you click a ticket',
        'MKanban gained WIP limits per column, custom column headers and footers (for example an Add card button), and keyboard support for moving cards within and between columns. Its docs page has new examples: a project board, WIP limits, a sales pipeline with totals, adding cards and saving moves to an API',
        'MTransferList gained a select-all checkbox and a counter in each pane, a second line per item (description), an adjustable list height, and double-click to move a single item across. Its docs page has new examples: building a team, role permissions, a searchable country list and custom empty states',
        'MDragDropList can now hold fully custom rows with the new bare prop (cards, pills, any shape), place the drag grip inside your own design, react while a row is being dragged, and be locked with disabled. Its docs page has eight new examples: a task list, a playlist, home screen sections, a ranking that saves on every change, project cards, pills and more',
        'MDragDropList can be reordered with the keyboard (Space to pick up, arrows to move, Space to drop, Esc to cancel), with each step announced to screen readers',
        'MFileUpload can now be cleared and paired with your own Upload button: an optional v-model with the file list, a clear() method, and an actions slot below the list. New docs examples show an upload with live progress per file, and clearing the list from a template ref. The first two examples are now centered',
        'MChatBubble can show that the other person is typing (bouncing dots) or recording a voice message (a mic with a moving wave), like in messaging apps. Set typing to \'text\' or \'audio\' while it\'s happening and swap it for the real message when it arrives. The docs page has a live demo',
        'MChatBubble\'s Custom Content example has redesigned in-bubble action buttons, tinted with the bubble\'s own color instead of chips that clashed with it',
        'More MRelativeTime examples on its docs page: a live feed whose timestamps keep counting up, a countdown that passes "now", every unit from seconds to years, the same values in eight languages, and the accepted input formats',
      ],
      changed: [
        'The MQRCode examples now encode https://m3ui.dev, so scanning them opens this site',
        'MKanban was redesigned with the same props: cards lift and follow your finger or mouse across columns, a dashed slot shows where they\'ll land while the others make room, and the board scrolls on its own near the edges. Columns and cards now follow Material 3 surfaces, corners and elevation',
        'MTransferList was redesigned in Material 3 style with the same props: softer panels, list-item rows that highlight when checked, a pill search field, and animated moves. On narrow screens the two panes now stack with up/down arrows',
        'MDragDropList was rebuilt with the same props: the dragged row now lifts and follows your finger or mouse while the others slide out of its way, then settles into place. Rows now have Material 3 list-item height, padding and hover, so they look taller than before',
        'MRating was rebuilt with the same props, now designed with Material 3 building blocks. Empty icons now show as outlines, hovering or pressing an icon shows a soft circle in the rating\'s color instead of making it grow, and a disabled rating uses M3\'s disabled colors',
        'MRating can now be rated by dragging, with the mouse or a finger. Dragging past the first icon clears it back to 0',
        'MRating works with the keyboard: arrow keys move up or down by one (or by half with halfIncrements), Home and End jump to 0 and the maximum, and a focus ring shows when you tab to it. A readonly rating is no longer a tab stop, and screen readers announce its value',
        'MPullToRefresh is out of beta now that pulling with a finger works on mobile. Its docs page has five new examples: an inbox list, custom color/size/threshold, disabled, short content, and refreshing from a button',
        'MResult\'s default titles and descriptions were always in Spanish. They now follow the language set with createM3UI, in English by default and translated in all the bundled locales. The info status also gets a default description now. Its docs page has new examples, all in English: order confirmed, not found, access denied, server error, empty state and payment failed',
      ],
      fixed: [
        'MKanban didn\'t work with a finger on phones; long-press a card to drag it. Moving a card down within a column also no longer lands one spot too far',
        'In MTransferList, clicking right on a row\'s checkbox showed it checked but didn\'t select the item, so it couldn\'t be moved. It now works',
        'MDragDropList didn\'t work with a finger on phones. Long-press a row to drag it, or drag right away from the grip when using handle. Checkboxes and switches inside a row also no longer start a drag by accident, and the code samples on its docs page used a slot name that didn\'t exist',
        'MFileUpload\'s progress bar, spinner and done/error icons never updated when you changed a file\'s status or progress. They now do. Dropping a rejected file in single-file mode also no longer removes the file already selected',
        'MNavigationRail\'s expanded variant no longer glitches when collapsing: the item labels used to disappear and pop back in. They now shrink away smoothly, and expand just as smoothly',
        'In MChatBubble, the read/delivered checkmarks on a secondary or tertiary bubble used the primary bubble\'s color. They now match the bubble',
        'MRating with halfIncrements never showed a half icon. Halves, and any fraction (like a 4.3 average), now render exactly, with any icon, not just the star',
        'Clicking the current MRating value a second time reset it to 0. It now keeps the value',
        'MPullToRefresh couldn\'t be pulled with a finger in a mobile browser: the indicator started to follow, then jumped back up because the browser took the drag as a normal scroll. Pulling down at the top of the list now works, and swiping up still scrolls normally',
      ],
    },
  },
  {
    version: '0.8.5',
    date: '2026-10-04',
    changes: {
      changed: [
        'MTable with selectable now works like MDataTable: clicking a row no longer selects it by default. Only its checkbox does. Clicking the row now emits the new row-click event, which MTable didn\'t have before, so a table can let you select rows and also open one by clicking it. The old click-anywhere-to-select behavior is still there with the new selectOnRowClick prop',
      ],
      fixed: [
        'MMenu and MContextMenu could stay stuck on screen, open or half-closed, when an item closed the menu and then navigated to another page (like a "Log out" item that sends you to the login page). The menu was removed mid-animation and its panel was left behind. It now always goes away',
      ],
    },
  },
  {
    version: '0.8.4',
    date: '2026-10-04',
    changes: {
      changed: [
        'MDataTable with selectable: clicking a row no longer selects it by default — only its checkbox does. Clicking the row now emits row-click, which before never fired while selectable was on, so a table couldn\'t let you select rows and also open one by clicking it. The old click-anywhere-to-select behavior is still there with the new selectOnRowClick prop',
      ],
    },
  },
  {
    version: '0.8.3',
    date: '2026-09-27',
    changes: {
      added: [
        'A --font-mono token alongside the existing --font-sans, so the monospace font used for code in MCodeEditor and MMarkdown can be swapped just like the main one. New Typography page under Styles covering both tokens, self-hosting fonts, switching fonts at runtime, and the full M3 type scale — plus a Font menu in this site\'s top bar to try Google Fonts live for both UI text and code',
      ],
      fixed: [
        'Changing --font-sans to use a different font didn\'t reach every component — MChart (legend, tooltips) and MCircleProgressBar (percentage label) had Roboto hardcoded, and MCodeEditor/MMarkdown had Roboto Mono hardcoded. All of them now follow the font tokens, and MChart also picks up a font changed at runtime and redraws once web fonts finish loading',
        'MChart\'s axis labels and radar labels didn\'t use the app font at all — they rendered in Chart.js\'s own default (Helvetica). They now match the rest of the chart',
        'MCodeEditor never actually showed Roboto Mono — CodeMirror\'s own base styles forced a generic monospace font on the inner scroll area, overriding the font set on the editor. Code now renders in the --font-mono font (Roboto Mono by default)',
        'Scrolling inside a menu that lives inside another menu (like a long list in a submenu, or anything inside a mobile "More options" menu) closed the whole menu — the outer menu took the scroll for one outside it. Scrolling inside any nested menu now keeps them open. MContextMenu, which closed on any scroll at all (even inside itself), gets the same fix',
      ],
    },
  },
  {
    version: '0.8.2',
    date: '2026-09-21',
    changes: {
      fixed: [
        'MMenu and MContextMenu submenus were effectively unusable on touch — tapping an item inside a submenu could close the submenu before the tap actually registered on it, because the submenu opened and closed purely off desktop hover events, and touch taps fire a hover-exit signal on the parent item first. Hover handling now ignores touch/pen entirely, and tapping (or pressing Enter/Space on) a parent item toggles its submenu directly, giving touch and keyboard users a real way to open one instead of relying on hover alone',
        'A menu nested inside another menu\'s own content (e.g. a "Language" or "Color palette" picker menu living inside a "More options" overflow menu, like the one in this site\'s own navbar) — clicking anything inside the nested menu closed the outer one first, before the click could apply, so the pick silently never took effect. Both render their popup independently at the very end of the page, so the outer menu had no way to tell a click inside the nested one apart from a click truly outside — now fixed for any nesting depth',
        'MSpotlightSearch and MCommandPalette: having more than one of either mounted at the same time (e.g. an app-wide spotlight search plus a page that also demos the component) meant a single keypress opened all of them at once, since each listens for its own hotkey independently with no awareness of the others. Now only the first one to see the keypress opens',
        'The push submenu navigation (submenuMode="push") didn\'t actually animate — the new level would just appear with no slide at all. Rewritten to drive the motion directly instead of relying on the framework\'s CSS-class-based transition system, which wasn\'t reliably completing in this particular setup',
        'Grouped panels in the expressive menu variant had their shadow clipped on the left/right edges, and each group\'s background read as a slightly different, inconsistent shade next to the rest of the menu. Both fixed — groups now get proper breathing room for their shadow and match the menu\'s own background exactly',
        'Two sibling menus sharing the same parent (like "Language" and "Color palette" both living inside the same "More options" overflow menu) could end up open at the same time — a side effect of the nested-menu fix above. Opening one now correctly closes any other already-open sibling under that same parent, without affecting unrelated menus elsewhere on the page',
        'MMenu and MContextMenu\'s close animation still looked like an abrupt snap rather than a smooth shrink — the previous fix for this (0.8.1) used the wrong kind of motion curve entirely (a fixed-duration easing curve standing in for what\'s actually a physics-based spring in the real design system). Porting the spring faithfully still wasn\'t enough on its own: the fade-out settles faster than the shrink, so the panel was going invisible before the shrink even finished — you never actually saw it. Close is now the literal reverse playback of the open animation, so the shrink stays visible the whole time and mirrors open exactly',
        'That same open/close animation flickered when toggled quickly (tapping to open and close repeatedly) — the animation in flight wasn\'t being stopped before a new one started, so two competing animations ran at once, each fighting over the same visual state every frame. It now always stops the previous one first, and picks up smoothly from wherever it currently was instead of snapping back to a fixed starting point',
        'The close animation also had a noticeable pause before anything visibly happened — the tail end of the recorded motion (reused in reverse for close, see above) included a stretch that\'s already visually identical to fully open even though it\'s technically still settling, and reversed that landed right at the start of close as dead time before any real movement. Trimmed to where it\'s actually visually done instead',
      ],
      changed: [
        'MMenu used to keep repositioning itself to follow its trigger while the page scrolled, only closing once the trigger scrolled fully offscreen. Now it closes immediately on scroll instead, matching MSelect/MAutocomplete/MMultiSelect and MContextMenu, which already worked that way',
      ],
      added: [
        'MMenu and MContextMenu gained a submenuMode prop (\'flyout\' | \'push\', default \'flyout\', unchanged from before). \'push\' is a mobile-friendly alternative to the hover flyout: tapping an item with a submenu replaces the menu\'s own content in place with the submenu and a back header, instead of opening a separate side panel — works at any nesting depth, with a real directional slide (the new level slides in while the old one slides out, reversed when going back) rather than a static swap, and Escape (or the back row) stepping up one level at a time',
        'MMenuItem gained a keepOpen prop (default false) for checkable/toggle items — when set, clicking the item no longer closes the menu, so a "Columns" or "Sort by" style menu can stay open while the user picks several options',
        'MMenu and MContextMenu gained a variant prop (\'standard\' | \'expressive\', default \'standard\', unchanged from before). \'expressive\' switches Material 3\'s square-ish baseline corners for its newer, rounder "vertical menu" styling — pair it with a new gap prop on MMenuDivider (a no-op outside an expressive menu) to split the panel at that divider into two separately rounded, separately elevated groups with a visible gap between them, instead of an in-line divider line',
      ],
    },
  },
  {
    version: '0.8.1',
    date: '2026-09-20',
    changes: {
      fixed: [
        'MTopAppBar\'s navigation icon (and trailing action icons) sat noticeably closer to the bar\'s edge than M3\'s real spacing — the row padding only accounted for the app bar\'s own edge padding, missing the extra invisible margin a real M3 icon button gets from its minimum touch-target size. Now corrected to the exact 16dp inset',
        'MCalendar, MScheduler, MDatePicker, MDatePickerModal, MDateRangePicker, and MDateRangePickerModal ignored the app\'s configured locale entirely — their month/weekday/time formatting used a hardcoded Spanish default instead of following createM3UI({ locale }) the way MRelativeTime already did. Now all six follow the app\'s active locale automatically (still overridable per-instance via their own locale prop)',
        'MMenu and MContextMenu\'s open/close animation read as stiff opening and janky closing — the scale motion was too subtle (a 5% bump) and, worse, closing used a shorter, differently-shaped animation than opening instead of mirroring it. Both now use a proper 80%-to-100% scale over a matching duration in both directions, so closing actually looks like the reverse of opening instead of an abrupt cut',
        'MKanban\'s empty-column text was hardcoded in Spanish regardless of locale — while fixing that, found the same bug in MTree (its emptyText prop defaulted to a hardcoded Spanish string instead of following the locale) and MTreeTable (hardcoded text with no override prop at all). All three now follow the app\'s configured locale by default, same as the rest of the library, with emptyText still available as a per-instance override',
        'MCodeEditor: selecting text on the current line made the selection invisible — the active-line highlight was a fully opaque color painted over CodeMirror\'s selection layer, which renders behind the line content by design. The active-line highlight is now a subtle translucent tint instead, so a selection on that line shows through it correctly',
        'MSelect, MAutocomplete, MMultiSelect, MMultiAutocomplete, and MSearchBar silently dropped any class (or other attribute) passed to them — each one\'s template renders the visible field and its dropdown/panel as two separate root elements, which Vue doesn\'t auto-forward attributes to without extra wiring these five were missing. In practice this meant something like a fixed-width class had no effect, and the field would silently resize itself based on its own content instead (e.g. the selected option\'s label length). All five now forward class/attrs correctly',
        'The Monochrome palette wasn\'t actually pure black-and-white despite the docs saying so — its primary and surface colors were near-black/near-white grays rather than true #000/#fff. Corrected to genuinely pure black and white for those roles',
        'MCarousel left visible dead space between items while scrolling — a neighboring item\'s reserved width stayed at its full size even as its visible mask shrank, instead of the layout closing the gap as it shrank. Fixed so items reflow smoothly with no dead space',
      ],
      changed: [
        'Breaking: MCarousel (the old fixed-width slide carousel) is renamed to MSimpleCarousel — MCarousel now names the real M3 multi-browse carousel described below, and both couldn\'t keep the same name. Update your import if you were using the old fixed-width one',
      ],
      added: [
        'MButton gained an iconPos prop (\'leading\' | \'trailing\', default \'leading\') so a button\'s icon can sit after the label instead of before it — useful for a "Next" or "Open" style button — matching a capability real M3 buttons already support',
        'New component: MShape — clips its content (or renders a filled shape with no content) into one of Material 3\'s 35 real "expressive" shapes (Cookie9Sided, Clover4Leaf, Gem, Sunny, Heart, and 30 more), fully responsive rather than locked to a fixed pixel size. Changing the shape prop spring-morphs into the new outline with real physics instead of a CSS transition, and a new speed prop tunes how fast that morph plays out',
        'New component: MShortNavigationBar — Material 3 Expressive\'s shorter navigation bar (64dp vs. MNavigationBar\'s classic 80dp), with two real, independent options: arrangement (\'equal\' fills the bar edge to edge for small screens, \'centered\' groups items toward the middle for medium/landscape screens) and iconPosition (\'top\' stacks the icon above the label, \'start\' places it beside the label in one pill — typically paired with a centered arrangement)',
        'New component: MToggleButton — Material 3 Expressive\'s standalone toggle button (filled/tonal/elevated/outlined variants, matching MButton\'s naming). Distinct from MSegmentedButton/MButtonGroup, which are groups of options — this is a single button. Morphs its own corner radius on a real spring between a full pill (unchecked), a squared corner (checked), and an even tighter squeeze while actively pressed, and swaps to genuinely different color tokens on check rather than just a highlighted version of the same color',
        'MCarousel is now the real M3 multi-browse carousel — one large focal item at rest, with neighboring items continuously masked and resized toward a small "peek" size the further they scroll from the focal position, instead of fixed-size slides. Real defaults ported exactly: minSmallItemWidth/maxSmallItemWidth default to 40/56, itemSpacing defaults to 0, and the focal item sits at the scroll container\'s left edge rather than centered',
      ],
    },
  },
  {
    version: '0.8.0',
    date: '2026-09-18',
    changes: {
      added: [
        'MCodeEditor gained C, C++, Rust, and Assembly language support — C and C++ share the same parser (there\'s no separate C-only package), and Assembly highlighting is more basic than the others since it has no dedicated modern CodeMirror package',
        '10 new color palettes, bringing the total to 40: a hand-authored Monochrome (true pure black-and-white, no hue tint at all, distinct from the library\'s existing muted-gray palettes) plus 9 new jewel-tone colors — Rust, Gold, Emerald, Turquoise, Cobalt, Sapphire, Amethyst, Magenta, and Mauve — generated the same way as the existing 30 to fill real gaps in the color spectrum',
        'MTabs gained a scrollable prop (default false): tabs now evenly fill the available width with no scrolling by default, matching M3\'s Fixed TabRow — pass scrollable to restore the previous natural-width, scroll-on-overflow behavior (M3\'s Scrollable TabRow). This changes the default look for existing usage with many tabs',
        'MMenu and MContextMenu support keyboard navigation now — opening a menu focuses its first item, and ArrowUp/ArrowDown move focus between items',
        'MNavigationRail gained an expanded prop, matching M3\'s wide navigation rail: items switch from a narrow centered icon to a full-width row with the icon and label side by side, and the rail widens from 80px to 220px. Row height stays constant so toggling never shifts other items, and the label reveals with a left-to-right wipe growing out from the icon. Doesn\'t include the real component\'s draggable resize yet, but see the modal variant below',
        'MNavigationRail gained a modal variant: instead of reflowing the app\'s layout, expanding now opens a scrim-backed panel flush against the screen edge with a slight spring overshoot on open, closable via the scrim, Escape, or picking an item',
        'MDialog gained an optional #icon slot (its presence also centers the title, matching M3\'s spec) and a closable prop (default true) to opt out of the header close button, which isn\'t actually part of M3\'s dialog spec',
        'MDialog gained an optional divider above the actions row that appears automatically once the content has more to scroll to, and disappears once scrolled to the bottom',
        'MDialog gained a maxHeight prop, mirroring the existing maxWidth',
        'MCard gained a disabled prop with real per-variant disabled colors, and clickable cards are now fully keyboard-accessible (reachable via Tab, activatable with Enter/Space, with a visible focus ring) — previously there was no way to reach or trigger one without a mouse',
        'MCheckbox, MRadio, and MSwitch all gained real hover/press/focus feedback (a state-layer overlay plus a focus-visible ring) they were completely missing before — MSwitch\'s version tracks the moving thumb rather than staying in a fixed spot',
        'MSwitch gained an icon prop (default true) — M3\'s actual default Switch has no checkmark icon in the thumb at all, so this exposes that plainer variant too',
        'MChip\'s clickable chips gained a keyboard-focus ring and a real hover/press state layer, replacing a hover effect that would have visually replaced a filled/selected chip\'s own color instead of overlaying it',
        'MListItem gained an overline prop and #overline slot — the third text region M3\'s spec defines above the headline, previously missing entirely',
        'MFab gained a new medium size tier (80dp), the M3 size between the existing regular and large tiers',
      ],
      fixed: [
        'All text-field-shaped inputs — MTextField, MSelect, MAutocomplete, MMultiSelect, MMultiAutocomplete, MNumberField, MMaskField, MTagInput, MPinInput, and the date/time/color pickers\' trigger fields — shared the same corner radius (8px instead of M3\'s 4px), leading icon size (20px instead of 24dp), and disabled-state bugs (one flat opacity instead of M3\'s split values for text/label/border/background, which made filled fields look far more washed out and outlined borders far more visible than they should). Also added a tinted text caret, which was missing everywhere',
        'MSelect\'s empty-dropdown text was hardcoded in Spanish regardless of locale; now goes through the same locale system as the rest of the library',
        'MMultiSelect/MMultiAutocomplete let you remove a chip by its × even while the whole field was disabled',
        'MNavigationBar/MNavigationRail\'s active item label was tinted the same as its icon; M3 actually uses a different color for each',
        'MNavigationBar was missing its container shadow entirely',
        'MNavigationDrawer: default width was 288px instead of M3\'s 360px, the modal variant had the wrong surface color and far too much shadow, active rows were shorter than spec, and the far edge had no corner rounding',
        'MTabs: label typography, icon size, the icon-tab height (primary), and the secondary indicator thickness all corrected to match M3 exactly',
        'MMenu/MMenuItem/MContextMenu\'s dropdown panels had the same corner-radius bug as the text fields above, and menu items had no visible keyboard-focus ring at all',
        'MDialog/MConfirmDialog\'s padding, max-width, and min-width corrected to spec; also fixed the title rendering slightly off-center when both the icon slot and the close button were showing at once',
        'MButton and MIconButton\'s five size tiers (xs through xl) had several wrong dimensions — icon size, spacing, and especially the large/xl tiers, which are meant to be a much bigger jump in the real spec than they were. Also fixed the outlined variant\'s border color and disabled-state opacity',
        'MIconButton\'s filled/tonal variants had a fake shadow standing in for hover feedback instead of any real state layer — replaced with one',
        'MCard\'s hover/press elevation now differs correctly per variant — only the elevated variant should actually lift on hover and stay lifted while pressed; filled/outlined were using the same behavior by mistake',
        'MCheckbox\'s touch target, check-icon size, and corner radius corrected to spec; also fixed a regression (introduced while adding the hover/focus feedback above) where clicking the checkbox could make an unrelated part of the host page jump-scroll',
        'MChip\'s shape now morphs into a full pill once selected instead of staying a fixed rounded-square; also corrected its neutral border color and disabled-state opacity',
        'MRadio had the same missing touch-target and hover/press feedback issues MCheckbox did, now fixed the same way (MRadio has no focus ring in the real spec, unlike Checkbox/Chip, so it doesn\'t get one)',
        'MSwitch\'s on-check icon color, handle recoloring on hover/press, and the handle\'s grow-while-pressed animation all corrected to match spec',
        'MBadge\'s dot and label sizes, plus the label\'s typography, corrected to spec',
        'MListItem\'s minimum row height wasn\'t enforced (rows were shorter than spec), and the selected-state highlight color wasn\'t applied consistently across every context it\'s used in',
        'MTooltip: the plain variant had a shadow it shouldn\'t (M3\'s default elevation is 0), plus wrong padding/max-width/sizing; the rich variant had the wrong elevation and subhead color',
        'MSnackbar: shape, elevation, icon size, action-button typography, and minimum height all corrected to spec',
        'MSegmentedButton\'s disabled-state opacity was applied as one flat value across content and border instead of two different ones per spec; also fixed a dead color option that didn\'t actually change anything',
        'MSplitButton had the same size-tier bugs MButton did (see above), plus icon size, padding, and inner-corner fixes',
        'MButtonGroup\'s button spacing and inner corner radius corrected on its one real spec-defined size tier',
        'MBottomSheet: corners, elevation, a missing max-width cap, and the drag handle\'s color/touch-target all corrected to spec',
        'Library-wide: the dark scrim behind dialogs, drawers, pickers, and other overlays was slightly too opaque (40% instead of M3\'s 32%) across 16+ components — now consistent everywhere, including MOverlay and MSpotlightSearch which an earlier pass of this fix missed',
        'MToolbar wasn\'t enforcing M3\'s real container height, its floating variant\'s pill shape and (lack of) default elevation, or the different padding the floating vs. docked variants should have',
        'MTopAppBar: edge padding, the elevated state\'s color+elevation swap, and the navigation icon\'s color all corrected to spec',
        'MSelect/MAutocomplete\'s selected option now uses a solid highlight color instead of a translucent one, matching the rest of the library\'s selected-state treatment',
        'MDatePicker/MDateRangePicker\'s dropdown variants brought up to match what their Modal siblings already had right (panel size, radius, color, day-cell height), plus a shared weekday-header bug fixed across all four picker files',
        'MTimePickerModal: digit-box size, typography, and the drag handle all corrected to spec; MTimePicker\'s (dropdown) outer shell had the same color/shape bug as the date pickers above',
        'MFab\'s elevation was wrong at every interaction state, plus icon/shape sizing on the small and large tiers; MFabMenu\'s item rows had the same elevation bug',
        'MLoadingIndicator\'s bare shape sizing ratio and its contained variant\'s active color both corrected to spec',
        'MSearchBar: elevation, divider color, and back-button color corrected, plus a keyboard-focus ring it was completely missing before',
        'MProgressBar and MCircleProgressBar: thickness unified to spec, MProgressBar\'s linear variant gained the gapped-track look its wavy variant already had, and MCircleProgressBar\'s default size is now correctly variant-aware instead of one flat value',
        'MCodeEditor\'s placeholder prop was declared but never actually did anything — it\'s now wired up to show placeholder text when the editor is empty',
        'MChatBubble\'s avatarSrc prop was dead code (the MAvatar it renders internally has no way to show an image) — removed',
        'Two type exports (JsonEditorLabels, JsonViewerLabels) that should have been importable from the package weren\'t actually reachable — fixed',
        'MCodeEditor\'s line-number gutter didn\'t reach the full height of the editor, leaving a mismatched blank strip below it whenever there was more empty space than lines of code (most visible with few lines, a tall minHeight, or stretching the whole component to match a taller sibling) — fixed, and the component now properly fills a stretched container instead of just sitting at its own minimum height',
      ],
    },
  },
  {
    version: '0.7.1',
    date: '2026-09-18',
    changes: {
      added: [
        'New --color-scrim design token — M3 keeps scrim distinct from shadow even though both are black in the baseline theme. 17 backdrop-rendering components (MDialog, MBottomSheet, MSideSheet, MNavigationDrawer, MOverlay, MFab, MTour, MCommandPalette, MSpotlightSearch, the *Modal pickers, MSelect/MAutocomplete/MMultiSelect/MMultiAutocomplete) now use it instead of a hardcoded black overlay',
        'MCheckbox and MSwitch gained a color prop (primary/secondary/tertiary/error), matching MRadio',
      ],
      fixed: [
        'MCheckbox, MRadio, and MSwitch now have a full 48×48px touch target around their visual control, matching M3\'s minimum — previously the small visible control itself was the only clickable area',
        'Disabled MButton/MIconButton/MChip/MCheckbox no longer just go translucent (a disabled filled-primary button used to still read as blue) — content now dims to on-surface 38%, container to on-surface 12%, matching the real M3 split',
        'MCard\'s clickable state now shows a proper hover/pressed state-layer overlay, not just the elevation change',
        'MFab\'s extended (icon+label) layout padding corrected to M3\'s exact asymmetric spacing plus its minimum width',
        'MSlider\'s inactive track no longer tints toward whatever color is active (e.g. an error-colored slider\'s empty track is no longer reddish) — it\'s a fixed secondary-container tone, matching the real M3 slider',
        'MSlider disabled state now dims content and track separately instead of one flat opacity',
        'MSlider had no visible keyboard-focus indicator at all — it now narrows and rings the handle on focus, matching its existing drag-press behavior',
        'MSlider\'s default size now uses the exact M3 handle height/gap/press-ratio instead of approximated values',
      ],
    },
  },
  {
    version: '0.7.0',
    date: '2026-09-17',
    changes: {
      added: [
        'MLoadingIndicator documented on the Feedback page — color variants, the contained variant, and a dedicated sizes example',
        'MPullToRefresh (beta) documented on the Feedback page, with notes on when it actually applies (nested scroll containers, or app shells where the browser\'s native gesture doesn\'t fire) versus a plain page scroll, which already gets pull-to-refresh for free on mobile, and on its known reliability limits as a touch drag in an actual mobile browser tab',
        'MFabMenu documented on the Buttons page — the M3 FAB Menu, built on top of MFab\'s #content slot, with examples for the independent size/itemSize props, colors (including per-item overrides), the extended (icon+label) trigger, the scrim toggle, direction/alignment combinations, and a functional note-actions example (edit/duplicate/share/delete)',
        'MSearchBar documented on the Navigation page — the M3 search bar, with docked and fullscreen examples, one showing it embedded in MTopAppBar\'s #title slot, and one for the iconPosition/textAlign props',
      ],
      fixed: [
        'Docs site now self-hosts Material Symbols via the material-symbols npm package instead of the Google Fonts CDN, so icons render offline and without a third-party request',
        'MTopAppBar\'s navigation icon had a hardcoded Spanish aria-label regardless of the active locale; now translated, and its medium/large variants use the exact M3 container heights instead of a slightly-short approximation',
        'MTabs primary/secondary indicator now uses the same physics as the real M3 component (two independent springs for offset and width, matching androidx.compose.material3.TabRow) instead of a hand-made stretch animation, and no longer loses its animation to a race with the tabs-list watcher',
      ],
    },
  },
  {
    version: '0.6.4',
    date: '2026-09-16',
    changes: {
      fixed: [
        'MSlider centered and range variants: the fill next to a thumb now follows that thumb\'s actual pinned position near 0%/100%, instead of occasionally creeping past it and closing the gap around it',
        'MSlider centered and range variants: track segment corners now match the standard variant — rounded where a segment touches the real track end, square where it meets a thumb, and square on both ends for a segment sitting between two thumbs',
        'MSlider track-end corners are now a touch rounder/softer across all variants',
      ],
    },
  },
  {
    version: '0.6.3',
    date: '2026-09-15',
    changes: {
      fixed: [
        'MWindow bring-to-front z-index counter is now shared across every instance (previously each window kept its own independent counter, so with 3+ windows open, clicking one to bring it to the front could fail to actually come to the top)',
        'MWindow z-index range now starts lower, keeping it below the app-level overlay scale used by MDialog, the *Modal pickers, MSelect/MAutocomplete/MMultiSelect/MMultiAutocomplete, MSpotlightSearch, and MCommandPalette — windows no longer render on top of a real modal/spotlight/command palette',
        'MTerminal: the last line of the initial lines prop no longer forces a trailing newline, so the cursor sits right after that line instead of dropping to an empty line below it — useful for a prompt as the last line in an interactive shell-style demo',
      ],
    },
  },
  {
  version: '0.6.2',
  date: '2026-09-14',
  changes: {
    added: [
      'New component: MPageProgress — thin top loading bar for page/route transitions with a trickle-then-complete animation',
      'MPageProgress auto-detects vue-router and automatically wires itself to beforeEach/afterEach/onError without adding vue-router as a dependency',
      'New composable: usePageProgress() — shared progress state with start(), set(pct), and done() for manual or router-driven page progress',
      'MPageProgress auto prop (default true) controls vue-router auto-wiring',
      'MPageProgress position prop (top | bottom, default top) controls which edge of the viewport the progress bar is pinned to',
      'New component: MBar — draggable Electron title bar for frameless windows, with customizable icon, title, alignment, trailing content, and window controls',
      'MBar platform prop supports Windows and macOS title bar conventions, including native macOS traffic-light spacing',
      'MBar icon automatically detects image sources (URL, data URI, or file path) versus Material Symbol names',
      'MBar supports minimize/maximize/close controls with corresponding events, configurable button visibility, maximized state, and double-click-to-maximize behavior',
      'MSlider corner stop dots now hide once the fill passes them, and the standard variant no longer shows a start indicator, matching the official M3 slider',
      'MSlider thumb now maintains a constant margin from the track ends, with matching fill gaps at 0% and 100%',
      'MSlider standard variant now uses fully rounded outer fill corners and square corners facing the thumb, matching the official M3 slider',
      'MSlider gained fillColor and thumbColor props for independently customizing the filled track and thumb colors',
      'MSlider gained thumbIcon to replace the draggable bar thumb with a Material Symbol icon',
      'MSlider corner icon now uses its own edge inset and is naturally covered by the thumb when overlapping',
      'MSlider stops variant now hides the stop currently under the thumb, including both thumbs in range mode',
    ],
  },
},
  {
    version: '0.6.1',
    date: '2026-09-13',
    changes: {
      added: [
        'New component: MLightbox — Material 3 fullscreen image lightbox with prev/next arrow navigation, keyboard arrow-key navigation, and swipe/drag-to-navigate via Pointer Events (mouse and touch)',
        'MLightbox auto-detects <img> elements rendered in its default slot (opt out with data-lightbox="false") and wires click-to-open automatically, so wrapping arbitrary content — including MMarkdown output — makes every image in it clickable without building an items array by hand; pass an explicit items array instead for full programmatic control (modelValue/index v-models, open()/close()/next()/prev() exposed via template ref)',
        'MLightbox opens with a Discord-style animation: when opened from a detected/clicked thumbnail, the image visibly expands from that thumbnail\'s on-screen position and size to fullscreen; falls back to a plain scale-up when there\'s no originating element',
        'MLightbox showThumbnails prop (default false) shows a row of clickable thumbnails at the bottom for jumping directly to an image',
        'MLightbox rounded prop (default true) rounds the corners of the main opened image',
        'MLightbox loop prop (default true) controls whether navigating past the first/last image wraps around',
        'createM3UI gained a persistPalette option (default true, matching prior behavior) — set to false to make palette a hard default that always wins on boot regardless of what\'s already stored in localStorage, and to stop later useColorPalette().set() calls from persisting either (they still apply live)',
        'useColorPalette() gained setPersistPalette(enabled) to toggle localStorage persistence at runtime, plus a persistPalette ref reflecting the current state',
      ],
    },
  },
  {
    version: '0.6.0',
    date: '2026-09-09',
    changes: {
      added: [
        'New component: MPinInput — OTP/PIN code input with one box per character, auto-advance on type, smart backspace, arrow-key navigation, and full-code paste support',
        'MPinInput type prop (numeric/alphanumeric) and masked prop (password-style dots) for PIN vs. verification-code use cases',
        'MPinInput groups prop (segment sizes, e.g. [2, 4, 2, 3, 1, 3]) with a configurable separator for license/activation-key style layouts — length is derived as the sum of the groups',
        'MPinInput complete event, fired once with the full value as soon as every box is filled',
        'material-symbols listed as an optional peer dependency, documented as a self-hosted/offline alternative to the Google Fonts CDN for Material Symbols Outlined',
        'New component: MCopyButton — copy-to-clipboard icon button with temporary success feedback, copied/error events',
        'New component: MPasswordMeter — password strength meter (length + character variety heuristic), 5 levels with customizable labels, emits score',
        'New component: MRelativeTime — auto-updating "3 minutes ago" / "in 2 hours" text using the native Intl.RelativeTimeFormat, with an adaptive refresh cadence',
        'M3Locale gained a lang field (BCP-47 tag) set by every packaged locale — MRelativeTime reads it via useLocale() to auto-match the app locale without a locale prop on every instance',
        'New component: MQRCode — QR code generator rendered as inline SVG, available from the @m3ui-vue/m3ui-vue/qrcode entry point with qrcode-generator as an optional peer dependency',
        'MQRCode rounded prop (default true) rounds the outer container corners, independent of the scannable pattern itself',
        'MQRCode moduleStyle prop (square/dots, default square): dots rounds each module corner individually based on its neighbors, so connected runs (the finder-pattern squares especially) merge into smooth shapes instead of showing notches; both styles scan identically',
        'New component: MExportButton — exports an array of objects to CSV or JSON with one click (real browser download), exported/error events, no dependencies',
        'New component: MSignaturePad — canvas signature capture with pointer events, clear()/undo()/isEmpty()/toDataURL() exposed via template ref, begin/end/change events',
        'New component: MKbd — keyboard-shortcut hint chip; accepts a \'+\'-delimited string or an array of keys, with a customizable separator',
        'New component: MBarcode — barcode generator (Code128, EAN13, UPC, CODE39, and other symbologies) rendered as inline SVG, available from the @m3ui-vue/m3ui-vue/barcode entry point with jsbarcode as an optional peer dependency, with an error slot for values invalid in the given format',
      ],
    },
  },
  {
    version: '0.5.10',
    date: '2026-09-09',
    changes: {
      fixed: [
        'Bumped vue to ^3.5.42 and vue-tsc to ^3.3.11 (latest stable); typescript stays on ~6.0.3 since TypeScript 7\'s native compiler drops the classic API vue-tsc needs for .vue type-checking',
      ],
    },
  },
  {
    version: '0.5.9',
    date: '2026-08-19',
    changes: {
      added: [
        'New component: MShader — Shadertoy-style GLSL fragment shaders on WebGL2, with optional WGSL shaders on WebGPU when available',
        'MShader custom uniforms alongside built-in iTime, iResolution, iMouse, and iFrame',
        'MShader paused and pixelRatio props, loading/fallback/error slots, and ready/error events',
      ],
    },
  },
  {
    version: '0.5.8',
    date: '2026-07-30',
    changes: {
      fixed: [
        'MDataTable no longer caches whether the row-actions/row-expand slots are present, so adding or removing them dynamically updates the table immediately instead of requiring a full remount',
      ],
    },
  },
  {
    version: '0.5.7',
    date: '2026-07-30',
    changes: {
      added: ['MTimePicker now emits a value as soon as an hour is picked, using the currently selected minute'],
      fixed: ['createM3UI no longer overwrites a palette the user already chose on every app boot'],
    },
  },
  {
    version: '0.5.6',
    date: '2026-07-21',
    changes: {
      fixed: [
        'MDataTable minHeight no longer defaults to 20rem — tables size to their content unless minHeight is explicitly set',
        'MDataTable empty state has a sensible minimum height by default even without minHeight',
      ],
    },
  },
  {
    version: '0.5.5',
    date: '2026-07-21',
    changes: {
      fixed: [
        'MDataTable loading skeleton row count now matches the reserved minHeight instead of always showing a full page of rows',
        'MDataTable empty-state message now centers vertically within the reserved height',
      ],
    },
  },
  {
    version: '0.5.4',
    date: '2026-07-18',
    changes: {
      fixed: ['MNavigationDrawer static section titles no longer get compressed when space is tight'],
    },
  },
  {
    version: '0.5.3',
    date: '2026-07-18',
    changes: {
      fixed: ['MNavigationDrawer long content no longer overflows its scrollable sections'],
    },
  },
  {
    version: '0.5.2',
    date: '2026-07-09',
    changes: {
      fixed: [
        'MJsonEditor and MJsonViewer text is now localized instead of hardcoded in Spanish',
        'MJsonEditor no longer overwrites freshly formatted/minified text with a stale copy',
        'MCodeEditor text selection is now visibly highlighted',
        'MCircleProgressBar wavy variant wave now travels in the correct direction',
      ],
    },
  },
  {
    version: '0.5.1',
    date: '2026-07-01',
    changes: {
      fixed: [
        'MContextMenu now closes when the page is scrolled instead of staying anchored to a stale position',
        'Toast and notification duplicate-count badge no longer gets clipped mid-animation when dismissed, and fades out in sync with the item instead of popping off abruptly',
        'MColorPicker and MColorPickerModal: dragging past the saturation/brightness area edge no longer triggers native text selection on the page',
      ],
    },
  },
  {
    version: '0.5.0',
    date: '2026-06-30',
    changes: {
      added: [
        'New component: MMenuDivider — horizontal divider for MMenu and MContextMenu',
        'shortcut prop on MMenuItem — displays a keyboard shortcut label aligned to the right',
        'MContextMenu rewritten to slot-based composition — uses MMenuItem + #children slots like MMenu (removes items prop)',
        'MTreeTable expand/collapse animation — height + opacity transition matching MTree and MExpansionPanel',
        'errorLabel prop on all input components — separates the error message from the boolean error state',
      ],
      fixed: [
        'MSlider range variant: crossing thumbs then clicking near the crossed position caused the wrong thumb to jump',
        'MCircleProgressBar indeterminate: trailing end trembled at minimum arc size — fixed via stroke-dashoffset animation',
        'MAbsolute defaults to top/left 8px when no position props are passed',
        'MWindow corner resize handles enlarged (12→20px) and edges (5→8px) for easier grabbing',
      ],
    },
  },
  {
    version: '0.4.7',
    date: '2026-06-30',
    changes: {
      added: [
        'New component: MCircleProgressBar — animated ring progress with wavy (bumpy wave) and circle (smooth arc) variants',
        'MCircleProgressBar default slot — embed any content centered inside the ring; percentage label hidden automatically',
        'MCircleProgressBar indeterminate state — M3-style spinning arc with subtle grow/shrink breathing animation',
        'thickness prop for MCircleProgressBar and MProgressBar to control stroke width',
        'MProgressBar wavy variant — wave appears smoothly above 10% and fades at 100%, margin animates in sync',
        'Toast and notification deduplication — identical messages show a count badge instead of stacking',
        'icon: null option in useToast and useNotification to suppress the icon entirely',
      ],
      fixed: [
        'MColorPicker and MColorPickerModal: drag not working on mobile (touch-action: none)',
        'MCircleProgressBar: edge gap now scales sub-linearly with thickness to stay proportional',
        'MProgressBar wavy variant: inactive track overlapping wave due to Vue style / rAF conflict',
      ],
    },
  },
  {
    version: '0.4.6',
    date: '2026-06-25',
    changes: {
      fixed: ['Flex1 in drawer modal not filling available height'],
    },
  },
  {
    version: '0.4.5',
    date: '2026-06-25',
    changes: {
      fixed: ['Drawer custom content slot not stretching to use all available space'],
    },
  },
  {
    version: '0.4.4',
    date: '2026-06-24',
    changes: {
      added: ['MNavigationDrawer item click event (@item-click)'],
    },
  },
  {
    version: '0.4.3',
    date: '2026-06-24',
    changes: {
      added: ['Debounced prop for text inputs (MTextField and related)'],
    },
  },
  {
    version: '0.4.2',
    date: '2026-06-24',
    changes: {
      added: ['Dynamic locale switching at runtime'],
      fixed: ['Slider lag on mobile devices'],
    },
  },
  {
    version: '0.4.1',
    date: '2026-06-24',
    changes: {
      fixed: ['Modal variant broken in MAutocomplete and MMultiAutocomplete'],
    },
  },
  {
    version: '0.4.0',
    date: '2026-06-23',
    changes: {
      added: [
        'New component: MSplitButton — button with primary action and dropdown',
        'New component: MButtonGroup — groups related buttons together',
        'New component: MToolbar — horizontal toolbar container',
        'Button size variants: xs, sm, md, lg, xl on MButton and MSplitButton',
        'Ripple effect in MIconButton with size variants',
        'Segmented style variant for list components',
        'Dialog fullscreen variant',
        'Carousel improvements (beta)',
        'Rich tooltip — arbitrary content inside MTooltip',
        'useNotification composable and MNotification component',
        'useDevice composable with device/viewport info',
        'FAB auto-close on scroll',
        'FAB custom expand content via #expand slot',
        'Docked input variant auto-closes on scroll',
        'Modal variant for MDatePicker and MTimePicker',
        'Modal variant for MColorPicker',
        'Modal variant for MSelect, MAutocomplete, MMultiAutocomplete, and MMultiSelect',
        'Improved toast system with richer API',
      ],
      fixed: [
        'Slider centered variant gap',
        'Expansion panel animation regression',
        'MTagInput on mobile',
      ],
    },
  },
  {
    version: '0.3.1',
    date: '2026-06-22',
    changes: {
      added: ['New component: MChatBubble — speech-bubble style message display'],
      fixed: [
        'MWindow clamp-to-content behavior',
        'Touch event handling in MWindow',
        'MWindow vertical resize delay',
      ],
    },
  },
  {
    version: '0.3.0',
    date: '2026-06-21',
    changes: {
      added: [
        'New component: MWindow — draggable and resizable floating window',
        'New component: MMultiAutocomplete — multi-value autocomplete input',
        'MAutocomplete and MTagInput general improvements',
        'hideSelected option in MSelect and MMultiSelect',
        'Expand chips inline in MMultiSelect',
        'Custom value data support in MSelect and MMultiSelect',
      ],
      fixed: [
        'Icons alignment in input fields (outline and filled variants)',
        'MTopAppBar height adjustment',
      ],
    },
  },
  {
    version: '0.2.7',
    date: '2026-06-21',
    changes: {
      added: ['MNavigationDrawer default slot for arbitrary custom content'],
    },
  },
  {
    version: '0.2.6',
    date: '2026-06-21',
    changes: {
      added: ['New header/footer slots in MNavigationDrawer'],
    },
  },
  {
    version: '0.2.5',
    date: '2026-06-21',
    changes: {
      added: [
        'Right drawer support in MAppLayout',
        'Drawer position variants: left, right, top, bottom',
        'MFooter layout component',
        'x / y offset props on MAbsolute and MFixed',
        'Navigation slot in MTopAppBar',
      ],
    },
  },
  {
    version: '0.2.4',
    date: '2026-06-21',
    changes: {
      added: [
        'Configurable width prop on MNavigationDrawer',
        'MAvatar image fallback — shows initials when image fails to load',
      ],
      fixed: ['MAppLayout drawer width not reflecting custom width prop'],
    },
  },
  {
    version: '0.2.3',
    date: '2026-06-21',
    changes: {
      fixed: ['Invisible custom scrollbar in WebKit-based browsers'],
    },
  },
  {
    version: '0.2.2',
    date: '2026-06-21',
    changes: {
      fixed: [
        'Incorrect locale entry keys',
        'Test files incorrectly included in tsconfig compilation',
      ],
    },
  },
  {
    version: '0.2.1',
    date: '2026-06-20',
    changes: {
      added: ['Unit test suite'],
    },
  },
  {
    version: '0.2.0',
    date: '2026-06-20',
    changes: {
      added: [
        'i18n — internationalization with createM3UI({ locale }) and useLocale()',
        'Preset locale bundles (EN, ES, FR, DE, PT, and more)',
        '10 new color palettes',
        'New component: MCarousel — image/content carousel',
        'MDataTable server-side pagination and sorting support',
        'New input types and variants',
        'Children item dividers in MNavigationDrawer with smooth transition',
        'Improved collapsed-variant children rendering in MNavigationDrawer',
      ],
      fixed: [
        'Icons and placeholder alignment in input fields',
        'Input outline icon vertical alignment',
      ],
    },
  },
  {
    version: '0.1.11',
    date: '2026-06-19',
    changes: {
      fixed: ['Excess padding in drawer modal header'],
    },
  },
  {
    version: '0.1.10',
    date: '2026-06-19',
    changes: {
      added: [
        'New components: MEmoji, MEmojiButton, MEmojiSelector',
        'Improved MBadge styling and variants',
        'Improved MMarkdown renderer',
        'MIconButton label is now optional',
      ],
      fixed: [
        'MMarkdown and MRichTextEditor rendering issues',
        'MTour overflow on mobile',
        'MFab click not firing on mobile',
      ],
    },
  },
  {
    version: '0.1.9',
    date: '2026-06-19',
    changes: {
      added: [
        'New display and layout components: MText, MTitle, MSubtitle, MSection, MRelative, MSticky, MCenter, MBox',
        'Improved absolute/fixed positioning components and list layouts',
        'New props in MAppLayout and MFab',
      ],
    },
  },
  {
    version: '0.1.8',
    date: '2026-06-18',
    changes: {
      added: [
        'Drawer full-close animation',
        'MDataTable row expand/collapse animation',
        'Improved label rendering',
      ],
      fixed: [
        'Minor Vue prop-type warnings',
        'MIconButton no longer requires a visible label',
      ],
    },
  },
  {
    version: '0.1.7',
    date: '2026-06-18',
    changes: {
      fixed: ['Dropdown element size on expand'],
    },
  },
  {
    version: '0.1.6',
    date: '2026-06-18',
    changes: {
      added: ['Improved MCard variants and surface styling'],
    },
  },
  {
    version: '0.1.5',
    date: '2026-06-18',
    changes: {
      added: ['Router-aware navigation components with to prop support'],
    },
  },
  {
    version: '0.1.4',
    date: '2026-06-18',
    changes: {
      fixed: ['MTour z-index stacking issue'],
    },
  },
  {
    version: '0.1.3',
    date: '2026-06-18',
    changes: {
      fixed: ['Context menu children positioning'],
    },
  },
  {
    version: '0.1.2',
    date: '2026-06-18',
    changes: {
      added: [
        'Vue language syntax highlighting in MCodeEditor',
        'Copy-to-clipboard icon in MCodeEditor',
        'Code editor general improvements',
        'Tailwind CSS source file entry point',
      ],
      fixed: [
        'CSS styles import ordering',
        'MFab expand overflow clipping',
        'MSelect placeholder spacing when option selected',
        'Tooltip auto-close on scroll',
      ],
    },
  },
  {
    version: '0.1.1',
    date: '2026-06-18',
    changes: {
      fixed: ['NPM publish workflow and CI pipeline setup'],
    },
  },
  {
    version: '0.1.0',
    date: '2026-06-18',
    changes: {
      added: [
        'Initial release of @m3ui-vue/m3ui-vue',
        '80+ components: Buttons, Inputs, Data Display, Feedback, Navigation, Layout, Overlays, Tables, Utility, Editors, Advanced',
        'Full TypeScript support with exported types',
        'Tailwind CSS v4 integration via @tailwindcss/vite',
        'Material Design 3 theming with 20 built-in color palettes',
        'Dark / light / system theme switching',
        'Composables: useToast, useTheme, useColorPalette, useLocale',
      ],
    },
  },
]

function isLatest(v: Version) {
  return v.version === versions[0]?.version
}

function isMajorMinor(v: Version) {
  return v.version.endsWith('.0')
}
</script>

<template>
  <MStack gap="xl" class="mx-auto max-w-3xl px-4 py-10">
    <!-- Header -->
    <MStack gap="sm">
      <MFlex align="center" gap="sm">
        <MIcon name="history" class="text-primary" :size="28" />
        <h1 class="text-display-small font-medium text-on-surface">Changelog</h1>
      </MFlex>
      <p class="text-body-large text-on-surface-variant">
        All notable changes to <code class="rounded bg-surface-variant px-1.5 py-0.5 text-on-surface-variant">@m3ui-vue/m3ui-vue</code>, version by version.
      </p>
    </MStack>

    <MDivider />

    <!-- Timeline -->
    <MStack gap="0">
      <div
        v-for="(entry, i) in versions"
        :key="entry.version"
        class="relative ps-8"
        :class="{ 'pb-10': i < versions.length - 1 }"
      >
        <!-- Timeline line -->
        <div
          v-if="i < versions.length - 1"
          class="absolute start-[11px] top-6 bottom-0 w-px bg-outline-variant"
        />

        <!-- Timeline dot -->
        <div
          class="absolute start-0 top-1 flex h-6 w-6 items-center justify-center rounded-full"
          :class="isLatest(entry) ? 'bg-primary' : isMajorMinor(entry) ? 'bg-secondary-container' : 'bg-surface-variant'"
        >
          <MIcon
            :name="isLatest(entry) ? 'new_releases' : isMajorMinor(entry) ? 'upgrade' : 'commit'"
            :size="14"
            :class="isLatest(entry) ? 'text-on-primary' : isMajorMinor(entry) ? 'text-on-secondary-container' : 'text-on-surface-variant'"
          />
        </div>

        <!-- Version card -->
        <MCard variant="outlined" class="overflow-hidden">
          <!-- Card header -->
          <div
            class="flex items-center justify-between px-5 py-3"
            :class="isMajorMinor(entry) ? 'bg-secondary-container/30' : ''"
          >
            <MFlex align="center" gap="sm">
              <span class="text-title-medium font-semibold text-on-surface">
                v{{ entry.version }}
              </span>
              <MChip v-if="isLatest(entry)" tone="primary" size="small" icon="new_releases">
                Latest
              </MChip>
              <MChip v-else-if="isMajorMinor(entry)" size="small" icon="upgrade">
                Minor
              </MChip>
            </MFlex>
            <span class="text-body-small text-on-surface-variant">{{ entry.date }}</span>
          </div>

          <MDivider />

          <!-- Changes -->
          <MStack gap="sm" class="px-5 py-4">
            <!-- Added -->
            <div v-if="entry.changes.added?.length">
              <MFlex align="center" gap="xs" class="mb-2">
                <MIcon name="add_circle" :size="16" class="text-tertiary" />
                <span class="text-label-medium font-medium text-tertiary">Added</span>
              </MFlex>
              <ul class="space-y-1 ps-1">
                <li
                  v-for="item in entry.changes.added"
                  :key="item"
                  class="flex items-start gap-2 text-body-medium text-on-surface-variant"
                >
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tertiary" />
                  {{ item }}
                </li>
              </ul>
            </div>

            <!-- Changed -->
            <div v-if="entry.changes.changed?.length">
              <MFlex align="center" gap="xs" class="mb-2">
                <MIcon name="swap_horiz" :size="16" class="text-primary" />
                <span class="text-label-medium font-medium text-primary">Changed</span>
              </MFlex>
              <ul class="space-y-1 ps-1">
                <li
                  v-for="item in entry.changes.changed"
                  :key="item"
                  class="flex items-start gap-2 text-body-medium text-on-surface-variant"
                >
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {{ item }}
                </li>
              </ul>
            </div>

            <!-- Fixed -->
            <div v-if="entry.changes.fixed?.length">
              <MFlex align="center" gap="xs" class="mb-2">
                <MIcon name="bug_report" :size="16" class="text-error" />
                <span class="text-label-medium font-medium text-error">Fixed</span>
              </MFlex>
              <ul class="space-y-1 ps-1">
                <li
                  v-for="item in entry.changes.fixed"
                  :key="item"
                  class="flex items-start gap-2 text-body-medium text-on-surface-variant"
                >
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-error" />
                  {{ item }}
                </li>
              </ul>
            </div>
          </MStack>
        </MCard>
      </div>
    </MStack>
  </MStack>
</template>
