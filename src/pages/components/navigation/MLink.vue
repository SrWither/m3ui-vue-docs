<script setup lang="ts">
import { MLink } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import SlotsTable from '@/components/SlotsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { SlotDef } from '@/components/SlotsTable.vue'

const linkProps: PropDef[] = [
  { name: 'to', type: 'string | RouteLocation', description: 'A vue-router location: a RouterLink with vue-router, an <a href> (string only) without it' },
  { name: 'href', type: 'string', description: 'A plain URL, always rendered as <a href>' },
  { name: 'external', type: 'boolean', description: 'Whether it leads to another site. Detected from the URL (an absolute http(s) URL on another host); set it to override' },
  { name: 'newTab', type: 'boolean', description: 'Open in a new tab (target="_blank" with noopener). Defaults to true for external links' },
  { name: 'download', type: 'boolean | string', default: 'false', description: 'A file to download: true, or the file name to save it as. Shows the download icon' },
  { name: 'icon', type: 'string', description: 'Leading Material Symbol' },
  { name: 'trailingIcon', type: 'string | false', description: 'Trailing Material Symbol; false hides the automatic open_in_new / download one' },
  { name: 'color', type: "'primary' | 'secondary' | 'tertiary' | 'error' | 'inherit'", default: "'primary'", description: 'Text color: a color role, or inherit to take the surrounding text color' },
  { name: 'underline', type: "'always' | 'hover' | 'none'", default: "'always'", description: 'Links inside running text should be told apart by more than color; hover or none for links that are clearly links already (a nav list, a footer)' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Shows the text dimmed and turns the link off: no navigation, out of the tab order' },
  { name: 'replace', type: 'boolean', default: 'false', description: 'With to and vue-router: replace the current history entry' },
]
const linkEvents = [{ name: 'click', payload: 'MouseEvent', description: 'The native click (not emitted while disabled)' }]
const linkSlots: SlotDef[] = [{ name: 'default', description: 'The link text' }]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MLink</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A text link that knows where it goes. With <code>to</code> it's a vue-router RouterLink (a plain
      <code>&lt;a href&gt;</code> in an app without vue-router); with <code>href</code>, always an
      <code>&lt;a&gt;</code>. Links to another site are spotted from the URL and handled for you:
      <code>rel="noopener noreferrer"</code>, a new tab, the <code>open_in_new</code> icon, and a note for screen readers
      that it opens a new tab. It stays inline, so a long link wraps with the text around it.
    </p>

    <ComponentDemo
      title="In running text"
      description="Internal links stay in the tab; the external one is detected from its URL. Underlined by default, so a link in a paragraph isn't told apart by color alone."
      :code="`<p>
  Read the <MLink to=&quot;/setup&quot;>setup guide</MLink>, then check the
  <MLink href=&quot;https://m3.material.io&quot;>Material 3 guidelines</MLink> for the details.
</p>`"
    >
      <p class="max-w-prose text-body-large">
        Read the <MLink to="/setup">setup guide</MLink>, then check the
        <MLink href="https://m3.material.io">Material 3 guidelines</MLink> for the details behind each component,
        or report a problem on <MLink href="https://github.com/SrWither/m3ui-vue/issues" icon="bug_report">GitHub</MLink>.
      </p>
    </ComponentDemo>

    <ComponentDemo
      title="Downloads, icons and colors"
      description="download adds the attribute and its icon (a string names the saved file); newTab opens a same-site page in a new tab; color takes a role or inherit."
      :code="`<MLink href=&quot;/report.csv&quot; download=&quot;sales-2026.csv&quot;>Sales report</MLink>
<MLink href=&quot;/print/invoice/42&quot; new-tab icon=&quot;print&quot;>Printable invoice</MLink>
<MLink to=&quot;/billing&quot; color=&quot;error&quot; icon=&quot;warning&quot;>Payment failed: update card</MLink>
<MLink href=&quot;https://status.example.com&quot; color=&quot;inherit&quot; underline=&quot;hover&quot;>Status page</MLink>`"
    >
      <div class="flex flex-col items-start gap-3 text-body-large">
        <MLink href="/favicon-192.png" download="m3ui-logo.png">Download the logo</MLink>
        <MLink href="/components" new-tab icon="widgets">All components in a new tab</MLink>
        <MLink to="/colors" color="error" icon="warning">Payment failed: update card</MLink>
        <MLink href="https://status.example.com" color="inherit" underline="hover">Status page</MLink>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Without underline"
      description="underline=&quot;none&quot; for links that are clearly links already, like a footer or a nav list; &quot;hover&quot; shows the line only under the pointer. Keep the default inside running text."
      :code="`<nav class=&quot;flex gap-6&quot;>
  <MLink to=&quot;/about&quot; underline=&quot;none&quot;>About</MLink>
  <MLink to=&quot;/setup&quot; underline=&quot;none&quot;>Setup</MLink>
  <MLink to=&quot;/i18n&quot; underline=&quot;none&quot;>i18n</MLink>
  <MLink href=&quot;https://github.com/SrWither/m3ui-vue&quot; underline=&quot;none&quot; icon=&quot;code&quot;>GitHub</MLink>
</nav>

<nav class=&quot;flex gap-6&quot;>
  <MLink to=&quot;/colors&quot; underline=&quot;hover&quot; color=&quot;inherit&quot;>Colors</MLink>
  <MLink to=&quot;/typography&quot; underline=&quot;hover&quot; color=&quot;inherit&quot;>Typography</MLink>
  <MLink to=&quot;/motion&quot; underline=&quot;hover&quot; color=&quot;inherit&quot;>Motion</MLink>
</nav>`"
    >
      <div class="flex flex-col gap-4 text-body-large">
        <nav class="flex flex-wrap gap-6">
          <MLink to="/about" underline="none">About</MLink>
          <MLink to="/setup" underline="none">Setup</MLink>
          <MLink to="/i18n" underline="none">i18n</MLink>
          <MLink href="https://github.com/SrWither/m3ui-vue" underline="none" icon="code">GitHub</MLink>
        </nav>
        <nav class="flex flex-wrap gap-6 text-on-surface-variant">
          <MLink to="/colors" underline="hover" color="inherit">Colors</MLink>
          <MLink to="/typography" underline="hover" color="inherit">Typography</MLink>
          <MLink to="/motion" underline="hover" color="inherit">Motion</MLink>
        </nav>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Disabled"
      description="The text stays readable but the link is off: no href, aria-disabled, and out of the tab order."
      :code="`<MLink to=&quot;/export&quot; disabled>Export (needs a paid plan)</MLink>`"
    >
      <MLink to="/export" disabled>Export (needs a paid plan)</MLink>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="linkProps" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="linkEvents" />

    <h3 class="mb-3 mt-6 text-title-large font-medium">Slots</h3>
    <SlotsTable :slots="linkSlots" />

    <ComponentPager current="MLink" />
  </div>
</template>
