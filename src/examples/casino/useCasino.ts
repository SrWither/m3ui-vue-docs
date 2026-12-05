/*
 * Shared state for Fortuna: the screen, the play-chip balance (kept in localStorage), the chip
 * value picked in the rack, a log of recent results and the daily bonus. Play chips only: nothing
 * here is money, and every result is drawn in the browser.
 */
import { computed, ref, watch } from 'vue'

export type Screen = 'lobby' | 'blackjack' | 'roulette' | 'slots' | 'quick'
export type Game = 'Blackjack' | 'Roulette' | 'Slots' | 'Dice' | 'Coin' | 'Scratch' | 'Bonus'

export interface LogEntry {
  id: number
  game: Game
  /** Chips won (positive) or lost (negative) */
  net: number
  detail: string
  at: number
}

const START = 1000
const KEY = 'fortuna-balance'
const BONUS_KEY = 'fortuna-bonus'

const screen = ref<Screen>('lobby')
const balance = ref(readNumber(KEY, START))
const chip = ref(25)
const log = ref<LogEntry[]>([])
const lastBonus = ref(localStorage.getItem(BONUS_KEY) ?? '')
let nextId = 0

watch(balance, (v) => localStorage.setItem(KEY, String(v)))

function readNumber(key: string, fallback: number) {
  const n = Number(localStorage.getItem(key))
  return Number.isFinite(n) && localStorage.getItem(key) !== null ? n : fallback
}

const today = () => new Date().toISOString().slice(0, 10)

export const CHIP_VALUES = [5, 25, 100, 500, 1000]

export function useCasino() {
  /** Takes a stake off the balance; false (and nothing taken) when there isn't enough */
  function stake(amount: number) {
    if (amount <= 0 || amount > balance.value) return false
    balance.value -= amount
    return true
  }
  /** Pays chips back (stake plus winnings) */
  function pay(amount: number) {
    if (amount > 0) balance.value += amount
  }
  function record(game: Game, net: number, detail: string) {
    log.value = [{ id: nextId++, game, net, detail, at: Date.now() }, ...log.value].slice(0, 30)
  }
  /** A fresh stack of play chips when the player runs dry */
  function topUp() {
    balance.value = Math.max(balance.value, START)
  }

  const bonusReady = computed(() => lastBonus.value !== today())
  function claimBonus(amount: number) {
    lastBonus.value = today()
    localStorage.setItem(BONUS_KEY, lastBonus.value)
    pay(amount)
    record('Bonus', amount, 'Daily wheel')
  }

  const biggestWin = computed(() => log.value.reduce((m, e) => Math.max(m, e.net), 0))

  return { screen, balance, chip, log, stake, pay, record, topUp, bonusReady, claimBonus, biggestWin }
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/** Chips in compact form: 1.2K */
export const chips = (n: number) => new Intl.NumberFormat('en', { notation: n >= 10000 ? 'compact' : 'standard' }).format(n)
