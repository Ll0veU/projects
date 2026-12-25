<script setup>
import { ref, onMounted } from 'vue'
import { toggleTheme } from '../theme.js'
import { lang, setLang, pick } from '../lang.js'

const BASE = import.meta.env.BASE_URL
const here = (href) => BASE.replace(/\/$/, '') === href.replace(/\/$/, '') && href !== ''

const links = [
  { href: '/',             label: { en: 'Home',     zh: '首页' } },
  { href: '/projects/',    label: { en: 'Projects', zh: '项目' } },
  { href: '/resume-site/', label: { en: 'Resume',   zh: '简历' } },
  { href: '/blog/',        label: { en: 'Blog',     zh: '博客' } },
  { href: '/contact/',     label: { en: 'Contact',  zh: '联系' } },
]

const dark = ref(false)
const menuOpen = ref(false)
onMounted(() => { dark.value = document.documentElement.classList.contains('dark') })
const onToggleTheme = () => { dark.value = toggleTheme() === 'dark' }
</script>

<template>
  <header class="no-print sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-line">
    <div class="max-w-shell mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
      <a href="/" class="font-display font-semibold text-[1.08rem] tracking-tight text-ink hover:text-accent transition-colors shrink-0">
        {{ lang === 'zh' ? '肖一招' : 'Yizhao Xiao' }}
      </a>

      <nav class="hidden md:flex items-center gap-6 text-[0.875rem]">
        <slot name="search" />
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          :class="[
            'py-1 transition-colors duration-150 whitespace-nowrap border-b-2',
            here(l.href)
              ? 'text-accent font-semibold border-accent'
              : 'text-muted border-transparent hover:text-ink'
          ]"
        >
          {{ pick(l.label) }}
        </a>

        <div class="flex items-center gap-2 ml-2 pl-3 border-l border-line">
          <div class="inline-flex items-center rounded-md border border-line bg-panel p-0.5 text-[0.74rem] font-medium" role="group" aria-label="Language / 语言">
            <button
              type="button"
              @click="setLang('zh')"
              :aria-pressed="lang === 'zh'"
              :class="['px-2 py-0.5 rounded transition-colors', lang === 'zh' ? 'bg-bg text-accent font-semibold shadow-sm' : 'text-muted hover:text-ink']"
            >中文</button>
            <button
              type="button"
              @click="setLang('en')"
              :aria-pressed="lang === 'en'"
              :class="['px-2 py-0.5 rounded transition-colors', lang === 'en' ? 'bg-bg text-accent font-semibold shadow-sm' : 'text-muted hover:text-ink']"
            >EN</button>
          </div>

          <button
            type="button"
            @click="onToggleTheme"
            aria-label="Toggle theme / 切换主题"
            class="w-8 h-8 grid place-items-center rounded-md border border-line bg-panel text-muted hover:text-ink hover:border-accent/50 transition-colors shrink-0"
          >
            <svg v-if="dark" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
            <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
        </div>
      </nav>

      <div class="flex md:hidden items-center gap-2 shrink-0">
        <div class="inline-flex items-center rounded-md border border-line bg-panel p-0.5 text-[0.72rem] font-medium" role="group" aria-label="Language / 语言">
          <button
            type="button"
            @click="setLang('zh')"
            :aria-pressed="lang === 'zh'"
            :class="['px-2 py-0.5 rounded transition-colors', lang === 'zh' ? 'bg-bg text-accent font-semibold shadow-sm' : 'text-muted']"
          >中文</button>
          <button
            type="button"
            @click="setLang('en')"
            :aria-pressed="lang === 'en'"
            :class="['px-2 py-0.5 rounded transition-colors', lang === 'en' ? 'bg-bg text-accent font-semibold shadow-sm' : 'text-muted']"
          >EN</button>
        </div>

        <button
          type="button"
          @click="onToggleTheme"
          aria-label="Toggle theme / 切换主题"
          class="w-8 h-8 grid place-items-center rounded-md border border-line bg-panel text-muted hover:text-ink transition-colors"
        >
          <svg v-if="dark" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>

        <button
          type="button"
          @click="menuOpen = !menuOpen"
          aria-label="Menu / 菜单"
          class="w-8 h-8 grid place-items-center rounded-md border border-line bg-panel text-ink transition-colors"
        >
          <span class="text-sm leading-none">{{ menuOpen ? '✕' : '☰' }}</span>
        </button>
      </div>
    </div>

    <div v-if="$slots['mobile-search'] || $slots.search" class="md:hidden border-t border-line/70 px-5 py-2 bg-bg/85">
      <slot name="mobile-search">
        <slot name="search" />
      </slot>
    </div>

    <Transition name="menu">
      <nav v-if="menuOpen" class="md:hidden border-t border-line bg-bg px-5 pb-4 pt-2">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          @click="menuOpen = false"
          class="block py-2.5 text-[0.9rem] transition-colors"
          :class="here(l.href) ? 'text-accent font-semibold' : 'text-muted hover:text-ink'"
        >
          {{ pick(l.label) }}
        </a>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.menu-enter-active, .menu-leave-active { transition: opacity .18s ease, transform .18s ease; }
.menu-enter-from, .menu-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
