/**
 * Theme bootstrap — light-first academic paper default.
 * Call applyInitialTheme() once in main.js before Vue mounts.
 */
const KEY = 'll0veu-theme-v2'

export function getStoredTheme() {
  try { return localStorage.getItem(KEY) } catch { return null }
}

export function setStoredTheme(t) {
  try { localStorage.setItem(KEY, t) } catch {}
}

export function applyInitialTheme() {
  const stored = getStoredTheme()
  const dark = stored === 'dark'
  document.documentElement.classList.toggle('dark', dark)
}

export function toggleTheme() {
  const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
  document.documentElement.classList.toggle('dark', next === 'dark')
  setStoredTheme(next)
  return next
}
