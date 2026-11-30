<script setup lang="ts">
import { ref } from 'vue'
import { MCommentThread, MCard } from '@m3ui-vue/m3ui-vue'
import type { CommentItem, MentionSource, Reaction } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import EventsTable from '@/components/EventsTable.vue'
import TypesTable from '@/components/TypesTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'
import type { EventDef } from '@/components/EventsTable.vue'
import type { TypeDef } from '@/components/TypesTable.vue'

const props: PropDef[] = [
  { name: 'comments', type: 'CommentItem[]', description: 'The comments, oldest first, each with its replies' },
  { name: 'composer', type: "'top' | 'bottom' | false", default: "'top'", description: 'The box for a new comment: above the comments, below them, or none' },
  { name: 'maxDepth', type: 'number', default: '3', description: 'Levels of replies that indent; deeper ones stay at the last level' },
  { name: 'repliesShown', type: 'number', default: '2', description: 'Replies shown without asking; more collapse behind "View N replies"' },
  { name: 'replies', type: 'boolean', default: 'true', description: 'Offer Reply on each comment' },
  { name: 'reactions', type: 'boolean', default: 'true', description: 'Emoji reactions (MReactions) on each comment' },
  { name: 'mentionSources', type: 'MentionSource[]', description: 'Turns the boxes into MMentionField with these @mention sources' },
  { name: 'canEdit', type: '(comment: CommentItem) => boolean', description: 'Who may edit and delete a comment; defaults to the ones marked mine' },
]
const events: EventDef[] = [
  { name: 'comment', payload: 'text: string', description: 'A new top-level comment' },
  { name: 'reply', payload: '(comment: CommentItem, text: string)', description: 'A reply to a comment' },
  { name: 'edit', payload: '(comment: CommentItem, text: string)', description: 'A comment was edited' },
  { name: 'delete', payload: 'comment: CommentItem', description: 'Delete was chosen on a comment' },
  { name: 'react', payload: '(comment: CommentItem, reactions: Reaction[])', description: 'A reaction was toggled: store the new reactions' },
]
const types: TypeDef[] = [
  {
    name: 'CommentItem',
    fields: [
      { name: 'id', type: 'string | number', required: true, description: 'Unique id' },
      { name: 'author', type: '{ name: string; avatar?: string }', required: true, description: 'Who wrote it; initials without an avatar URL' },
      { name: 'text', type: 'string', required: true, description: 'Plain text; @mentions stand out' },
      { name: 'createdAt', type: 'Date | string | number', required: true, description: 'Shown relative ("5 min ago"), as a date past a week' },
      { name: 'edited', type: 'boolean', description: 'Shows "edited"' },
      { name: 'replies', type: 'CommentItem[]', description: 'Its replies' },
      { name: 'reactions', type: 'Reaction[]', description: 'Its reactions' },
      { name: 'mine', type: 'boolean', description: 'Written by the current user: Edit and Delete' },
    ],
  },
]

const ME = { name: 'You' }
let nextId = 100
const minutes = (m: number) => Date.now() - m * 60_000
const comments = ref<CommentItem[]>([
  {
    id: 1, author: { name: 'Ana Torres' }, createdAt: minutes(95),
    text: 'The new snackbar placement above the FAB feels much better on phones. @Luis did you try it on the tablet?',
    reactions: [{ emoji: '👍', count: 3 }, { emoji: '🎉', count: 1, reacted: true }],
    replies: [
      { id: 2, author: { name: 'Luis Gómez' }, createdAt: minutes(80), text: 'Yes! On the tablet it lines up with the FAB too.' },
      { id: 3, author: ME, createdAt: minutes(60), text: 'Same here, shipping it today.', mine: true },
      { id: 4, author: { name: 'Marta Ruiz' }, createdAt: minutes(30), text: 'Can we get an Undo on archive as well?',
        replies: [{ id: 5, author: { name: 'Ana Torres' }, createdAt: minutes(10), text: '@Marta useUndo does exactly that 🙂' }] },
    ],
  },
  { id: 6, author: { name: 'Sofía Lima' }, createdAt: minutes(60 * 26), text: 'Love the wavy progress handoff.', reactions: [{ emoji: '❤️', count: 4 }] },
])

function find(list: CommentItem[], id: CommentItem['id']): CommentItem | undefined {
  for (const c of list) {
    if (c.id === id) return c
    const r = find(c.replies ?? [], id)
    if (r) return r
  }
}
function removeFrom(list: CommentItem[], id: CommentItem['id']): boolean {
  const i = list.findIndex((c) => c.id === id)
  if (i >= 0) { list.splice(i, 1); return true }
  return list.some((c) => removeFrom(c.replies ?? [], id))
}
const add = (text: string) => comments.value.push({ id: nextId++, author: ME, text, createdAt: Date.now(), mine: true })
function reply(parent: CommentItem, text: string) {
  const c = find(comments.value, parent.id)!
  ;(c.replies ??= []).push({ id: nextId++, author: ME, text, createdAt: Date.now(), mine: true })
}
function edit(comment: CommentItem, text: string) {
  const c = find(comments.value, comment.id)!
  c.text = text
  c.edited = true
}
const remove = (comment: CommentItem) => removeFrom(comments.value, comment.id)
const react = (comment: CommentItem, reactions: Reaction[]) => { find(comments.value, comment.id)!.reactions = reactions }

const people: MentionSource[] = [{ trigger: '@', items: ['Ana', 'Luis', 'Marta', 'Sofía'].map((n) => ({ id: n, label: n })) }]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MCommentThread</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A comment section: comments with their replies nested along a thread line, a box for a new comment, and on
      each comment Reply, emoji reactions and, on your own, Edit and Delete. Long reply chains wait behind "View N
      replies", and past a few levels replies stop drifting right. The thread doesn't change your data: it tells
      you what the user did (<code>comment</code>, <code>reply</code>, <code>edit</code>, <code>delete</code>,
      <code>react</code>) and you update <code>comments</code>.
    </p>

    <ComponentDemo
      title="Discussion"
      description="Reply, react, mention someone with @ (with mention-sources), and edit or delete your own comments from their ⋮ menu. Ctrl+Enter sends."
      :code="`<MCommentThread
  :comments=&quot;comments&quot;
  :mention-sources=&quot;people&quot;
  @comment=&quot;add&quot;
  @reply=&quot;reply&quot;
  @edit=&quot;edit&quot;
  @delete=&quot;remove&quot;
  @react=&quot;(comment, reactions) => (comment.reactions = reactions)&quot;
/>`"
    >
      <MCard variant="outlined" class="w-full max-w-2xl p-4">
        <MCommentThread
          :comments="comments"
          :mention-sources="people"
          @comment="add"
          @reply="reply"
          @edit="edit"
          @delete="remove"
          @react="react"
        />
      </MCard>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events</h3>
    <EventsTable :events="events" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Types</h3>
    <TypesTable :types="types" />

    <ComponentPager current="MCommentThread" />
  </div>
</template>
