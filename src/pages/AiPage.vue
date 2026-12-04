<script setup lang="ts">
import { MCard, MIcon } from '@m3ui-vue/m3ui-vue'
import { MCodeEditor } from '@m3ui-vue/m3ui-vue/code-editor'

const agentsCode = `UI components come from @m3ui-vue/m3ui-vue. Before using one, read its API in
node_modules/@m3ui-vue/m3ui-vue/dist/API.md (or https://m3ui.dev/llms.txt).`

const mcpInstallCode = `git clone https://github.com/smerechuk/m3ui-mcp.git
cd m3ui-mcp
npm ci --ignore-scripts`

const mcpClaudeCode = `# every project on this machine (user scope)
claude mcp add --scope user m3ui -- node /absolute/path/to/m3ui-mcp/src/server.ts

# or a single project: run it from that project's root folder
claude mcp add m3ui -- node /absolute/path/to/m3ui-mcp/src/server.ts`

const mcpJsonCode = `{
  "mcpServers": {
    "m3ui": {
      "command": "node",
      "args": ["/absolute/path/to/m3ui-mcp/src/server.ts"]
    }
  }
}`
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">AI agents</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Help your coding agent look up the real API instead of guessing component names, props and slots.
    </p>

    <h2 class="mb-4 text-headline-small font-medium">API docs made for LLMs</h2>
    <p class="mb-4 text-body-medium text-on-surface-variant">
      The whole API (every component's props, events, slots and types, generated from the source) is available in
      formats made for LLMs, so an agent can look up exactly what it needs:
    </p>
    <ul class="mb-4 list-disc space-y-2 ps-6 text-body-medium text-on-surface-variant">
      <li>
        <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">node_modules/@m3ui-vue/m3ui-vue/dist/API.md</code>:
        ships with the package, always matching the version you installed, and works offline.
      </li>
      <li>
        <a href="/llms.txt" class="text-primary underline">m3ui.dev/llms.txt</a>: an index with setup and a link per component.
        Every component page also exists as Markdown: add <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">.md</code>
        to its address (e.g. <a href="/components/buttons/mbutton.md" class="text-primary underline">/components/buttons/mbutton.md</a>).
      </li>
      <li>
        <a href="/llms-full.txt" class="text-primary underline">m3ui.dev/llms-full.txt</a>: everything in one file.
      </li>
    </ul>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      To point your agent at it, add a line to your project's <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">CLAUDE.md</code>
      or <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">AGENTS.md</code>:
    </p>
    <MCodeEditor :model-value="agentsCode" language="plain" :readonly="true" :line-numbers="false" min-height="50px" max-height="200px" class="mb-10" />

    <h2 class="mb-4 text-headline-small font-medium">MCP server (community)</h2>
    <p class="mb-4 text-body-medium text-on-surface-variant">
      <a href="https://github.com/smerechuk/m3ui-mcp" target="_blank" rel="noopener" class="text-primary underline">m3ui-mcp</a>, by
      <a href="https://github.com/smerechuk" target="_blank" rel="noopener" class="text-primary underline">smerechuk</a>,
      is a local MCP server with a knowledge base for M3UI Vue, the Nuxt module and the Material 3 guidelines. Any agent
      that speaks MCP (Claude Code, Cursor, Kiro…) can use it to:
    </p>
    <ul class="mb-4 list-disc space-y-2 ps-6 text-body-medium text-on-surface-variant">
      <li>search components, composables, directives, theme tokens, icons and locale keys (English names, with synonyms and typo tolerance);</li>
      <li>read a component's full API, generated from the library's own <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">api.json</code>, plus curated notes and examples;</li>
      <li>follow Material 3 and Expressive guidelines and recipes for common screens;</li>
      <li>
        check a template it wrote (<code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">check_template</code>):
        unknown components, props, events or slots, values outside a prop's options, wrong imports, with line numbers.
      </li>
    </ul>

    <MCard class="mb-6 flex items-start gap-3 p-4">
      <MIcon name="verified_user" :size="22" class="mt-0.5 shrink-0 text-primary" />
      <div class="text-body-medium text-on-surface">
        It runs on your machine, over stdio, and only reads its own files: no network access, no commands, nothing
        written. It's a community project, not maintained here. Needs Node.js 24.11 or newer.
      </div>
    </MCard>

    <h3 class="mb-2 text-title-large font-medium">Install</h3>
    <MCodeEditor :model-value="mcpInstallCode" language="plain" :readonly="true" :line-numbers="false" min-height="50px" max-height="200px" class="mb-6" />

    <h3 class="mb-2 text-title-large font-medium">Connect it to your agent</h3>
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Claude Code: <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">claude mcp add</code> registers a
      server only for the folder you run it in (its default <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">local</code>
      scope), so running it inside the m3ui-mcp clone leaves it unavailable in your own projects. Add
      <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">--scope user</code> to have it everywhere, or run it
      from each project's root. Either way, pass the server's absolute path (the one you cloned to).
    </p>
    <MCodeEditor :model-value="mcpClaudeCode" language="plain" :readonly="true" :line-numbers="false" min-height="50px" max-height="200px" class="mb-4" />
    <p class="mb-3 text-body-medium text-on-surface-variant">
      Other clients: add it to their <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">mcp.json</code>
      (or a <code class="rounded bg-surface-container-high px-1.5 py-0.5 text-primary">.mcp.json</code> in your project):
    </p>
    <MCodeEditor :model-value="mcpJsonCode" language="json" :readonly="true" :line-numbers="false" min-height="50px" max-height="300px" class="mb-4" />
    <p class="text-body-medium text-on-surface-variant">
      Its <a href="https://github.com/smerechuk/m3ui-mcp#readme" target="_blank" rel="noopener" class="text-primary underline">README</a> lists every tool.
    </p>
  </div>
</template>
