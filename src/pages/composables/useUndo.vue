<script setup lang="ts">
import { ref } from 'vue'
import { MCard, MListItem, MIconButton, MButton, useUndo } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const tasks = ref([
  { id: 1, text: 'Water the plants', done: false },
  { id: 2, text: 'Reply to Ana', done: false },
  { id: 3, text: 'Book the dentist', done: false },
  { id: 4, text: 'Renew the passport', done: false },
])
const log = ref<string[]>([])
const { run, undo, redo, canUndo, canRedo } = useUndo()

function remove(id: number) {
  const index = tasks.value.findIndex((t) => t.id === id)
  const task = tasks.value[index]!
  run({
    label: `"${task.text}" deleted`,
    do: () => { tasks.value.splice(tasks.value.indexOf(task), 1) },
    undo: () => { tasks.value.splice(index, 0, task) },
    // The server call waits until Undo isn't offered any more
    commit: () => { log.value.unshift(`DELETE /tasks/${task.id}`) },
  })
}
function toggle(id: number) {
  const task = tasks.value.find((t) => t.id === id)!
  run({ do: () => { task.done = !task.done }, undo: () => { task.done = !task.done } })
}

const types: TypeDef[] = [
  {
    name: 'useUndo(options?)',
    description: 'Returns the functions below. Call it in a component\'s setup',
    fields: [
      { name: 'run(action)', type: '(action: UndoableAction) => Promise<void>', required: true, description: 'Does the action and remembers it. With a label, shows a snackbar with Undo' },
      { name: 'undo()', type: '() => Promise<void>', required: true, description: 'Reverts the last action' },
      { name: 'redo()', type: '() => Promise<void>', required: true, description: 'Does the last undone action again' },
      { name: 'clear()', type: '() => Promise<void>', required: true, description: 'Forgets the history, committing whatever is waiting' },
      { name: 'canUndo / canRedo', type: 'ComputedRef<boolean>', required: true, description: 'For enabling Undo and Redo buttons' },
    ],
  },
  {
    name: 'UndoableAction',
    fields: [
      { name: 'do', type: '() => void | Promise<void>', required: true, description: 'Does it (again on redo)' },
      { name: 'undo', type: '() => void | Promise<void>', required: true, description: 'Reverts it' },
      { name: 'label', type: 'string', description: 'What happened ("Message archived"), shown in a snackbar with Undo. Without it, no snackbar' },
      { name: 'commit', type: '() => void | Promise<void>', description: 'Makes it final once Undo isn\'t offered any more (the snackbar closed, or the next action came): the request to your server while do only hid the item. Never called if it was undone' },
    ],
  },
  {
    name: 'UseUndoOptions',
    fields: [
      { name: 'limit', type: 'number', description: 'Most actions kept (50)' },
      { name: 'keyboard', type: 'boolean | MaybeRefOrGetter<HTMLElement>', description: 'Ctrl/Cmd+Z undoes, Ctrl/Cmd+Shift+Z or Ctrl+Y redo, except in text fields. true (default) listens on the window, an element only inside it, false not at all' },
      { name: 'duration', type: 'number', description: 'How long the snackbar stays, in ms (6000)' },
      { name: 'notify', type: '(label, undoLabel, duration) => Promise<boolean>', description: 'Shows the snackbar yourself, e.g. with MScaffold\'s showSnackbar(); resolve true if Undo was pressed. Defaults to useToast()' },
    ],
  },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">useUndo</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      Undo and redo for your app's actions, with Material's "Undo" snackbar after each one, the way Gmail says
      "Conversation archived · Undo". <code>run()</code> does an action and remembers how to revert it;
      <code>undo()</code> and <code>redo()</code> walk the history, also with Ctrl/Cmd+Z. An action with
      <code>commit</code> becomes final only once Undo isn't offered any more, so a delete can wait before telling
      your server.
    </p>

    <ComponentDemo
      title="Tasks"
      description="Delete a task: it goes away at once, and the request below is only sent when the snackbar closes (or when you delete another). Undo from the snackbar, the buttons or Ctrl+Z; checking a task is undoable too, without a snackbar."
      :code="`const { run, undo, redo, canUndo, canRedo } = useUndo()

function remove(task) {
  const index = tasks.value.indexOf(task)
  run({
    label: 'Task deleted',
    do: () => tasks.value.splice(index, 1),
    undo: () => tasks.value.splice(index, 0, task),
    commit: () => api.delete(task.id),
  })
}`"
    >
      <div class="flex w-full max-w-md flex-col gap-3">
        <div class="flex gap-2">
          <MButton variant="tonal" icon="undo" :disabled="!canUndo" @click="undo">Undo</MButton>
          <MButton variant="tonal" icon="redo" :disabled="!canRedo" @click="redo">Redo</MButton>
        </div>
        <MCard variant="outlined" class="overflow-hidden">
          <MListItem
            v-for="t in tasks"
            :key="t.id"
            :title="t.text"
            leading="checkbox"
            :active="t.done"
            clickable
            @click="toggle(t.id)"
          >
            <template #trailing>
              <MIconButton icon="delete" label="Delete" @click.stop="remove(t.id)" />
            </template>
          </MListItem>
        </MCard>
        <p class="font-mono text-body-small text-on-surface-variant">{{ log.length ? log.join(' · ') : 'No requests sent yet' }}</p>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">API</h3>
    <TypesTable :types="types" />

    <ComponentPager current="useUndo" />
  </div>
</template>
