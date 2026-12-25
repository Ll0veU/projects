import { ref } from 'vue'

const KEY = 'll0veu-lang'

function normalizeLang(val) {
  if (val === 'zh' || val === 'en') return val
  return null
}

function getQueryLang() {
  try {
    const param = new URLSearchParams(window.location.search).get('lang')
    return normalizeLang(param?.toLowerCase())
  } catch {
    return null
  }
}

export function getStoredLang() {
  try {
    return normalizeLang(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

export function setStoredLang(next) {
  try {
    localStorage.setItem(KEY, next)
  } catch {}
}

function detectInitialLang() {
  const fromQuery = getQueryLang()
  if (fromQuery) {
    setStoredLang(fromQuery)
    return fromQuery
  }
  const stored = getStoredLang()
  if (stored) return stored
  try {
    return navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

function syncDocumentLang(current) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = current === 'zh' ? 'zh-CN' : 'en'
  }
}

export const lang = ref(detectInitialLang())

export function applyInitialLang() {
  const initial = detectInitialLang()
  lang.value = initial
  syncDocumentLang(initial)
  return initial
}

export function setLang(next) {
  const normalized = normalizeLang(next) ?? 'en'
  lang.value = normalized
  setStoredLang(normalized)
  syncDocumentLang(normalized)
  try {
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', normalized)
      window.history.replaceState({}, '', url.toString())
    }
  } catch {}
  return normalized
}

export function toggleLang() {
  return setLang(lang.value === 'zh' ? 'en' : 'zh')
}

export function pick(value, current = lang.value) {
  if (value && typeof value === 'object' && !Array.isArray(value) && ('zh' in value || 'en' in value)) {
    return value[current] ?? value.en ?? value.zh ?? ''
  }
  return value
}
