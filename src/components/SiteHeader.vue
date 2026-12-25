<script setup>
import { ref, onMounted } from 'vue'
import { toggleTheme } from '../theme.js'
import { lang, toggleLang, pick } from '../lang.js'

const BASE = import.meta.env.BASE_URL
const here = (href) => BASE.replace(/\/$/, '') === href.replace(/\/$/, '') && href !== ''

const links = [
  { href: '/',             label: { en: 'Home', zh: '首页' } },
  { href: '/blog/',        label: { en: 'Blog', zh: '博客' } },
  { href: '/resume-site/', label: { en: 'Resume', zh: '简历' } },
  { href: '/projects/',    label: { en: 'Projects', zh: '项目' } },
  { href: '/contact/',     label: { en: 'Contact', zh: '联系' } },
]

const dark = ref(true)
const menuOpen = ref(false)
onMounted(() => { dark.value = document.documentElement.classList.contains('dark') })
const onToggle = () => { dark.value = toggleTheme() === 'dark' }
const onToggleLang = () => { toggleLang() }
</script>

<template>
  <header class="sticky top-0 z-40 backdrop-blur-md bg-bg/80 border-b border-line">
    <div class="max-w-shell mx-auto px-[6vw] h-14 flex items-center justify-between gap-2">
      <a href="/" class="font-mono text-sm tracking-tight flex items-center shrink-0">
        <span>ll0veu.xyz</span>
        <span class="inline-block w-[7px] h-[1.1em] bg-accent ml-[2px] animate-blink translate-y-[1px]"></span>
      </a>

      <!-- desktop: inline links + language + theme toggle -->
      <nav class="hidden md:flex items-center gap-[1.2vw] font-mono text-[0.72rem] uppercase tracking-[0.08em]">
        <slot name="search" />
        <a v-for="l in links" :key="l.href" :href="l.href"
           :class="['transition-colors duration-200 hover:text-accent whitespace-nowrap', here(l.href) ? 'text-accent' : 'text-muted']">
          {{ pick(l.label) }}
        </a>
        <button @click="onToggleLang" type="button" aria-label="Switch language / 切换语言"
          class="ml-1 h-7 px-2 inline-flex items-center justify-center border border-line rounded-sm hover:border-accent transition-colors duration-200 font-mono text-[0.68rem] tracking-[0.04em] whitespace-nowrap">
          <span :class="lang === 'zh' ? 'text-accent font-semibold' : 'text-muted'">中</span>
          <span class="text-line mx-1">/</span>
          <span :class="lang === 'en' ? 'text-accent font-semibold' : 'text-muted'">EN</span>
        </button>
        <button @click="onToggle" type="button" aria-label="Toggle theme / 切换主题"
          class="w-7 h-7 grid place-items-center border border-line rounded-sm hover:border-accent transition-colors duration-200 shrink-0">
          <span class="text-acid" v-if="dark">☾</span>
          <span class="text-accent" v-else>☀</span>
        </button>
      </nav>

      <!-- mobile: language + theme toggle + hamburger -->
      <div class="flex md:hidden items-center gap-2 shrink-0">
        <button @click="onToggleLang" type="button" aria-label="Switch language / 切换语言"
          class="h-7 px-2 inline-flex items-center justify-center border border-line rounded-sm hover:border-accent transition-colors duration-200 font-mono text-[0.68rem] tracking-[0.04em]">
          <span :class="lang === 'zh' ? 'text-accent font-semibold' : 'text-muted'">中</span>
          <span class="text-line mx-1">/</span>
          <span :class="lang === 'en' ? 'text-accent font-semibold' : 'text-muted'">EN</span>
        </button>
        <button @click="onToggle" type="button" aria-label="Toggle theme / 切换主题"
          class="w-7 h-7 grid place-items-center border border-line rounded-sm hover:border-accent transition-colors duration-200">
          <span class="text-acid" v-if="dark">☾</span>
          <span class="text-accent" v-else>☀</span>
        </button>
        <button @click="menuOpen = !menuOpen" type="button" aria-label="Menu / 菜单"
          class="w-7 h-7 grid place-items-center border border-line rounded-sm hover:border-accent transition-colors duration-200">
          <span class="text-acid text-[0.7rem] font-mono">{{ menuOpen ? '×' : '≡' }}</span>
        </button>
      </div>
    </div>

    <!-- mobile menu panel -->
    <Transition name="menu">
      <nav v-if="menuOpen" class="md:hidden border-t border-line bg-bg/95 backdrop-blur-md px-[6vw] pb-4 pt-2">
        <a v-for="l in links" :key="l.href" :href="l.href" @click="menuOpen = false"
           class="block py-3 font-mono text-[0.8rem] uppercase tracking-[0.08em] transition-colors duration-200"
           :class="here(l.href) ? 'text-accent' : 'text-muted hover:text-accent'">
          {{ pick(l.label) }}
        </a>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.menu-enter-active, .menu-leave-active { transition: opacity .2s ease, transform .2s ease; }
.menu-enter-from, .menu-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
