/*
 * Blackjack rules, with no Vue in them: a six-deck shoe, hand values (aces count 11 or 1) and
 * the dealer's rule (draws to 16, stands on every 17). Blackjack pays 3 to 2, a push returns the
 * stake. No splitting or insurance, to keep the example short.
 */
import type { CardRank, CardSuit } from '@m3ui-vue/m3ui-vue'

export interface Card {
  id: number
  rank: CardRank
  suit: CardSuit
}

const SUITS: CardSuit[] = ['spades', 'hearts', 'diamonds', 'clubs']
const RANKS: CardRank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
export const DECKS = 6

let nextId = 0

/** A shuffled shoe (Fisher–Yates with crypto random numbers) */
export function newShoe(decks = DECKS): Card[] {
  const shoe: Card[] = []
  for (let d = 0; d < decks; d++) for (const suit of SUITS) for (const rank of RANKS) shoe.push({ id: nextId++, rank, suit })
  const r = new Uint32Array(1)
  for (let i = shoe.length - 1; i > 0; i--) {
    crypto.getRandomValues(r)
    const j = r[0]! % (i + 1)
    ;[shoe[i], shoe[j]] = [shoe[j]!, shoe[i]!]
  }
  return shoe
}

const points = (rank: CardRank) => (rank === 'A' ? 11 : ['J', 'Q', 'K'].includes(rank) ? 10 : Number(rank))

/** The best total under 22, and whether an ace still counts 11 ("soft") */
export function handValue(cards: Pick<Card, 'rank'>[]) {
  let total = 0
  let aces = 0
  for (const c of cards) {
    total += points(c.rank)
    if (c.rank === 'A') aces++
  }
  while (total > 21 && aces > 0) {
    total -= 10
    aces--
  }
  return { total, soft: aces > 0 }
}

export const isBlackjack = (cards: Pick<Card, 'rank'>[]) => cards.length === 2 && handValue(cards).total === 21

export type Outcome = 'blackjack' | 'win' | 'push' | 'lose' | 'bust'

/** What the hand gets back for a bet (stake included) */
export function payout(outcome: Outcome, bet: number) {
  if (outcome === 'blackjack') return bet + Math.floor(bet * 1.5)
  if (outcome === 'win') return bet * 2
  if (outcome === 'push') return bet
  return 0
}

export function settle(player: Card[], dealer: Card[]): Outcome {
  const p = handValue(player).total
  const d = handValue(dealer).total
  if (p > 21) return 'bust'
  const pbj = isBlackjack(player)
  const dbj = isBlackjack(dealer)
  if (pbj && dbj) return 'push'
  if (pbj) return 'blackjack'
  if (dbj) return 'lose'
  if (d > 21 || p > d) return 'win'
  return p === d ? 'push' : 'lose'
}

/** The dealer draws on 16 or less and stands on every 17 */
export const dealerDraws = (dealer: Card[]) => handValue(dealer).total < 17
