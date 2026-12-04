<script setup lang="ts">
import { ref } from 'vue'
import { MButton, useConfirm, useToast } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const { confirm } = useConfirm()
const toast = useToast()
const result = ref('')

async function deleteProject() {
  const ok = await confirm({
    title: 'Delete project?',
    message: '“Website redesign” and its 24 files will be deleted for everyone.',
    confirmLabel: 'Delete',
    danger: true,
  })
  result.value = ok ? 'Confirmed: deleted' : 'Cancelled'
}

let attempts = 0
async function publish() {
  const ok = await confirm({
    title: 'Publish changes?',
    message: 'Everyone with the link will see the new version.',
    confirmLabel: 'Publish',
    onConfirm: async () => {
      await new Promise((r) => setTimeout(r, 1200))
      // The first try fails, to show the dialog staying open
      if (attempts++ % 2 === 0) {
        toast.error('Network error, try again')
        throw new Error('offline')
      }
    },
  })
  result.value = ok ? 'Published' : 'Cancelled'
}

const types: TypeDef[] = [
  {
    name: 'useConfirm()',
    description: 'Callable anywhere in the browser, including outside components (a store, a router guard)',
    fields: [
      { name: 'confirm(options)', type: '(options: ConfirmOptions) => Promise<boolean>', required: true, description: 'Opens the dialog; true when confirmed, false when cancelled (Cancel, Escape, the close button or the scrim). A call while one is open waits its turn. On the server it resolves false at once' },
    ],
  },
  {
    name: 'ConfirmOptions',
    fields: [
      { name: 'title', type: 'string', required: true, description: 'Dialog title' },
      { name: 'message', type: 'string', required: true, description: 'The question, or what will happen' },
      { name: 'confirmLabel', type: 'string', description: "Confirm button label; the locale's confirm when omitted" },
      { name: 'cancelLabel', type: 'string', description: "Cancel button label; the locale's cancel when omitted" },
      { name: 'danger', type: 'boolean', description: 'Error color on the confirm button, for destructive actions' },
      { name: 'onConfirm', type: '() => unknown', description: "Work to do with the dialog still open: the button spins until it settles, then the promise resolves true. If it throws, the dialog stays open to retry or cancel (report the error yourself, e.g. with a toast)" },
    ],
  },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">useConfirm</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      “Are you sure?” as one line of code: <code>await confirm({ … })</code> opens an MConfirmDialog and resolves
      <code>true</code> or <code>false</code>. Nothing to place in your template and no v-model to wire: like
      <code>useToast</code>, the dialog mounts itself the first time it's needed, with your app's locale.
    </p>

    <ComponentDemo
      title="Confirm a destructive action"
      description="danger paints the confirm button in the error color."
      :code="`import { useConfirm } from '@m3ui-vue/m3ui-vue'

const { confirm } = useConfirm()

async function deleteProject() {
  const ok = await confirm({
    title: 'Delete project?',
    message: 'Website redesign and its 24 files will be deleted for everyone.',
    confirmLabel: 'Delete',
    danger: true,
  })
  if (ok) await api.deleteProject()
}`"
    >
      <div class="flex flex-wrap items-center gap-4">
        <MButton color="error" variant="tonal" icon="delete" @click="deleteProject">Delete project</MButton>
        <span class="text-body-medium text-on-surface-variant">{{ result }}</span>
      </div>
    </ComponentDemo>

    <ComponentDemo
      title="Doing the work in the dialog"
      description="With onConfirm the dialog stays open while the work runs, its button spinning; if it throws, the dialog stays for another try. Try Publish above: the first attempt fails on purpose."
      :code="`const ok = await confirm({
  title: 'Publish changes?',
  message: 'Everyone with the link will see the new version.',
  confirmLabel: 'Publish',
  onConfirm: async () => {
    try {
      await api.publish()
    } catch (e) {
      toast.error('Network error, try again')
      throw e // keeps the dialog open
    }
  },
})`"
    >
      <MButton variant="tonal" icon="publish" @click="publish">Publish</MButton>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">API</h3>
    <TypesTable :types="types" />

    <ComponentPager current="useConfirm" />
  </div>
</template>
