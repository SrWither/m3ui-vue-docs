import { ref } from 'vue'

/*
 * Docs-only: the site's reading direction, for trying every component right to left. It sets `dir` on <html>,
 * the same thing an app in Arabic or Hebrew does, so teleported menus, dialogs and drawers see it too. Saved
 * across visits; picking Arabic in the language menu turns it on (see useSiteLocale).
 */
export type SiteDirection = 'ltr' | 'rtl'

const STORAGE_KEY = 'm3ui-docs-dir'

function initial(): SiteDirection {
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'rtl') return 'rtl'
  } catch { /* localStorage unavailable */ }
  return 'ltr'
}

export const siteDirection = ref<SiteDirection>(initial())

function apply() {
  if (typeof document === 'undefined') return
  if (siteDirection.value === 'rtl') document.documentElement.setAttribute('dir', 'rtl')
  else document.documentElement.removeAttribute('dir')
}
apply()

export function setSiteDirection(dir: SiteDirection) {
  siteDirection.value = dir
  apply()
  try { localStorage.setItem(STORAGE_KEY, dir) } catch { /* localStorage unavailable */ }
}

export function toggleSiteDirection() {
  setSiteDirection(siteDirection.value === 'rtl' ? 'ltr' : 'rtl')
}
