<script setup>
import { ref, computed, watch } from 'vue'
import content from './content.json'
import SiteHeader from './components/SiteHeader.vue'
import { lang, pick } from './lang.js'

const activeFilter = ref('all')

watch(
  lang,
  (current) => {
    if (typeof document !== 'undefined') {
      document.title = pick(content.meta.title, current)
    }
  },
  { immediate: true }
)

const counts = computed(() => {
  const map = { all: content.projects.length }
  for (const p of content.projects) {
    map[p.category] = (map[p.category] ?? 0) + 1
  }
  return map
})

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') return content.projects
  return content.projects.filter((p) => p.category === activeFilter.value)
})

const formatIndex = (idx) => String(idx + 1).padStart(2, '0')
</script>

<template>
  <SiteHeader />
  <main class="shell">
    <header class="pt-[4vw] md:pt-[5vw] pb-[3vw] max-w-read reveal">
      <p class="eyebrow">{{ pick(content.eyebrow) }}</p>
      <h1
        :class="[
          'font-display font-bold text-[clamp(2.5rem,7vw,5.5rem)] m-0 break-words',
          lang === 'zh' ? 'leading-[1.12] tracking-tight' : 'leading-[0.92] tracking-tightest'
        ]"
      >
        {{ pick(content.headline)[0] }}<br>
        <em class="not-italic text-accent">{{ pick(content.headline)[1] }}</em>
      </h1>
      <p class="lede">{{ pick(content.intro) }}</p>

      <!-- Category filter tabs with live counts -->
      <div
        role="tablist"
        :aria-label="pick(content.ui.filterAria)"
        class="mt-8 flex flex-wrap items-center gap-2.5"
      >
        <button
          v-for="tab in content.filters"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeFilter === tab.id"
          @click="activeFilter = tab.id"
          :class="[
            'px-3.5 py-2 border rounded-sm font-mono text-[0.74rem] tracking-[0.04em] transition-colors duration-200 inline-flex items-center gap-2',
            activeFilter === tab.id
              ? 'border-accent text-accent bg-panel'
              : 'border-line text-muted hover:text-ink hover:border-muted'
          ]"
        >
          <span>{{ pick(tab.label) }}</span>
          <span
            :class="[
              'text-[0.68rem] px-1.5 py-0.5 rounded-sm',
              activeFilter === tab.id ? 'bg-accent/15 text-accent' : 'bg-line/40 text-muted'
            ]"
          >
            {{ counts[tab.id] ?? 0 }}
          </span>
        </button>
      </div>
    </header>

    <section class="project-list border-t border-line delay-1">
      <article
        v-for="(project, idx) in filteredProjects"
        :key="project.id"
        class="project-card grid gap-4 md:grid-cols-[3rem_1fr] items-start border-b border-line py-8 md:py-9"
      >
        <span class="card-index pt-1">{{ formatIndex(idx) }}</span>

        <div class="min-w-0">
          <!-- Meta row: category, period, status badge -->
          <div class="flex flex-wrap items-center gap-2 mb-2.5 font-mono text-[0.68rem] tracking-[0.06em] uppercase">
            <span class="text-acid">{{ pick(content.categoryLabels[project.category]) }}</span>
            <span class="text-line">·</span>
            <span class="text-muted">{{ project.period }}</span>
            <span class="px-2 py-0.5 border border-line rounded-sm text-muted bg-panel/60">
              {{ pick(project.status) }}
            </span>
          </div>

          <h2 class="font-display font-medium text-[1.45rem] md:text-[1.8rem] leading-snug text-ink break-words m-0">
            {{ pick(project.name) }}
          </h2>

          <p class="text-[0.88rem] text-muted font-medium mt-1.5 leading-snug break-words">
            {{ pick(project.role) }}
          </p>

          <p class="text-ink/90 leading-relaxed max-w-[48rem] mt-3.5 break-words">
            {{ pick(project.description) }}
          </p>

          <!-- Verified metrics -->
          <ul v-if="pick(project.metrics)?.length" class="flex flex-wrap gap-2 mt-4 list-none p-0 m-0">
            <li
              v-for="metric in pick(project.metrics)"
              :key="metric"
              class="font-mono text-[0.72rem] px-2.5 py-1 border border-line bg-panel rounded-sm text-ink break-words"
            >
              {{ metric }}
            </li>
          </ul>

          <!-- Bottom bar: tech stack + verified external links / private status -->
          <div class="mt-5 pt-4 border-t border-line/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-acid">
              <template v-for="(tech, tIdx) in project.stack" :key="tech">
                <span>{{ tech }}</span>
                <span v-if="tIdx < project.stack.length - 1" class="text-line">·</span>
              </template>
            </div>

            <div v-if="project.links?.length" class="flex flex-wrap items-center gap-2 shrink-0">
              <a
                v-for="link in project.links"
                :key="link.url"
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line rounded-sm font-mono text-[0.7rem] tracking-[0.04em] text-ink hover:border-accent hover:text-accent transition-colors duration-200"
              >
                <span>{{ pick(link.label) }}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <span
              v-else
              class="font-mono text-[0.68rem] tracking-[0.04em] text-muted shrink-0"
            >
              {{ pick(content.ui.privateCode) }}
            </span>
          </div>
        </div>
      </article>
    </section>

    <footer class="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[0.88rem] text-muted">
      <p class="m-0 leading-relaxed">{{ pick(content.footer.note) }}</p>
      <div class="flex flex-wrap items-center gap-4 font-mono text-[0.72rem] uppercase tracking-[0.06em] shrink-0">
        <a
          v-for="item in content.footer.links"
          :key="item.href"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          class="hover:text-accent transition-colors duration-200 inline-flex items-center gap-1"
        >
          <span>{{ pick(item.label) }}</span>
          <span v-if="item.external" aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  </main>
</template>
