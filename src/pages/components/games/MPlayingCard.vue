<script setup lang="ts">
import { ref } from 'vue'
import { MPlayingCard, MButton } from '@m3ui-vue/m3ui-vue'
import type { CardRank, CardSuit } from '@m3ui-vue/m3ui-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import PropsTable from '@/components/PropsTable.vue'
import ComponentPager from '@/components/ComponentPager.vue'
import type { PropDef } from '@/components/PropsTable.vue'

const suits: CardSuit[] = ['spades', 'hearts', 'diamonds', 'clubs']
const ranks: CardRank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']

interface Card { id: number; rank: CardRank; suit: CardSuit; down: boolean }
let next = 0
const shuffled = () => {
  const deck = suits.flatMap((suit) => ranks.map((rank) => ({ rank, suit })))
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j]!, deck[i]!]
  }
  return deck
}
let deck = shuffled()
const hand = ref<Card[]>([])
const picked = ref(new Set<number>())
function deal() {
  if (deck.length < 5) deck = shuffled()
  picked.value = new Set()
  hand.value = deck.splice(0, 5).map((c) => ({ ...c, id: next++, down: true }))
  hand.value.forEach((c, i) => setTimeout(() => (c.down = false), 250 + i * 120))
}
deal()
function toggle(id: number) {
  const s = new Set(picked.value)
  if (s.has(id)) s.delete(id)
  else s.add(id)
  picked.value = s
}

const flipped = ref(true)

const allCode = `<MPlayingCard v-for="r in ranks" :key="r" :rank="r" suit="hearts" :width="72" />
<MPlayingCard rank="joker" :width="72" />`

const handCode = `<script setup lang="ts">
const hand = ref([{ id: 1, rank: 'Q', suit: 'hearts', down: true }, /* … */])
const picked = ref(new Set<number>())
<\/script>

<template>
  <TransitionGroup name="deal" tag="div" class="flex gap-2">
    <MPlayingCard
      v-for="c in hand"
      :key="c.id"
      :rank="c.rank"
      :suit="c.suit"
      :face-down="c.down"
      :selected="picked.has(c.id)"
      @click="toggle(c.id)"
    />
  </TransitionGroup>
</template>`

const backCode = `<MPlayingCard rank="K" suit="spades" :face-down="flipped" back-color="tertiary" @click="flipped = !flipped" />
<MPlayingCard rank="K" suit="spades" :face-down="flipped" @click="flipped = !flipped">
  <template #back>
    <div class="flex h-full items-center justify-center bg-inverse-surface text-inverse-on-surface">ACME</div>
  </template>
</MPlayingCard>`

const props: PropDef[] = [
  { name: 'rank', type: "'A' | '2' … '10' | 'J' | 'Q' | 'K' | 'joker'", description: 'The rank' },
  { name: 'suit', type: "'spades' | 'hearts' | 'diamonds' | 'clubs'", default: "'spades'", description: 'Ignored for the joker' },
  { name: 'faceDown', type: 'boolean', default: 'false', description: 'Shows the back; changing it flips the card in 3D' },
  { name: 'width', type: 'number', default: '96', description: 'Width in px; the height follows the 2.5 × 3.5 poker ratio' },
  { name: 'backColor', type: 'string', default: "'primary'", description: "The back's color: an M3 role or any CSS color" },
  { name: 'selected', type: 'boolean', default: 'false', description: 'Lifted, with a primary outline' },
  { name: 'clickable', type: 'boolean', default: 'false', description: 'A button (also when it has a click listener)' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed and not clickable' },
  { name: 'redColor', type: 'string', default: "'#c62828'", description: 'Hearts and diamonds' },
  { name: 'blackColor', type: 'string', default: "'#1d1b20'", description: 'Spades and clubs' },
]
</script>

<template>
  <div>
    <h1 class="mb-2 text-headline-large font-medium">MPlayingCard</h1>
    <p class="mb-8 text-body-large text-on-surface-variant">
      A French-suited playing card: corner indices, pips laid out as on a real deck, a big suit on the ace, a framed
      letter on the court cards and a joker. <code>faceDown</code> turns it over with a 3D flip, the back is a pattern
      in a role color or anything through <code>#back</code>, and <code>selected</code> lifts it for picking cards
      from a hand. Screen readers hear “Queen of hearts” (“Reina de corazones”, “Herz-Dame”…).
    </p>

    <ComponentDemo title="The Whole Suit" description="Pip layouts for 2–10, the ace, the court cards and the joker." :code="allCode">
      <div class="flex w-full flex-wrap justify-center gap-2">
        <MPlayingCard v-for="r in ranks" :key="r" :rank="r" suit="hearts" :width="72" />
        <MPlayingCard rank="joker" :width="72" />
      </div>
    </ComponentDemo>

    <ComponentDemo title="A Hand" description="Dealt face down, turned up one by one; tap cards to pick the ones to keep." :code="handCode">
      <div class="flex w-full flex-col items-center gap-4">
        <div class="flex flex-wrap justify-center gap-2 pt-3">
          <MPlayingCard
            v-for="c in hand"
            :key="c.id"
            :rank="c.rank"
            :suit="c.suit"
            :face-down="c.down"
            :selected="picked.has(c.id)"
            @click="toggle(c.id)"
          />
        </div>
        <MButton icon="style" @click="deal">Deal again</MButton>
      </div>
    </ComponentDemo>

    <ComponentDemo title="Backs" description="Tap to flip. A role color, or your own design through #back." :code="backCode">
      <div class="flex w-full justify-center gap-4">
        <MPlayingCard rank="K" suit="spades" :face-down="flipped" back-color="tertiary" @click="flipped = !flipped" />
        <MPlayingCard rank="K" suit="spades" :face-down="flipped" @click="flipped = !flipped">
          <template #back>
            <div class="flex h-full items-center justify-center bg-inverse-surface text-title-large font-semibold tracking-widest text-inverse-on-surface">ACME</div>
          </template>
        </MPlayingCard>
      </div>
    </ComponentDemo>

    <h3 class="mb-3 mt-6 text-title-large font-medium">Props</h3>
    <PropsTable :props="props" />
    <h3 class="mb-3 mt-6 text-title-large font-medium">Events and Slots</h3>
    <ul class="mb-6 list-disc space-y-1 ps-6 text-body-medium text-on-surface-variant">
      <li><code>click</code>: a clickable card was pressed</li>
      <li><code>#back</code>: the card's back</li>
      <li><code>#face</code>: replaces the whole face (<code>{ rank, suit }</code>), for decks of your own</li>
    </ul>

    <ComponentPager current="MPlayingCard" />
  </div>
</template>
