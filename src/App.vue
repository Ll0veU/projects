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
</script>

<template>
  <SiteHeader />
  <main class="shell">
    <header class="pb-6 border-b border-line reveal">
      <h1 class="font-display font-semibold text-[1.95rem] sm:text-[2.2rem] leading-tight tracking-tight text-ink m-0">
        {{ pick(content.heading) }}
      </h1>
      <p class="lede mt-2.5 mb-0 max-w-2xl">
        {{ pick(content.intro) }}
      </p>

      <!-- Category filter pills -->
      <div
        role="tablist"
        :aria-label="pick(content.ui.filterAria)"
        class="mt-5 flex flex-wrap items-center gap-2"
      >
        <button
          v-for="tab in content.filters"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeFilter === tab.id"
          @click="activeFilter = tab.id"
          :class="[
            'px-3.5 py-1.5 rounded-md border text-[0.82rem] font-medium transition-colors inline-flex items-center gap-2',
            activeFilter === tab.id
              ? 'border-accent bg-accentSoft text-accent'
              : 'border-line bg-panel text-muted hover:text-ink hover:border-accent/40'
          ]"
        >
          <span>{{ pick(tab.label) }}</span>
          <span
            :class="[
              'font-mono text-[0.7rem] px-1.5 py-0.5 rounded',
              activeFilter === tab.id ? 'bg-bg text-accent' : 'bg-bg/80 text-muted'
            ]"
          >
            {{ counts[tab.id] ?? 0 }}
          </span>
        </button>
      </div>
    </header>

    <section class="divide-y divide-line delay-1">
      <article
        v-for="project in filteredProjects"
        :key="project.id"
        class="py-7 grid gap-2 md:gap-6 md:grid-cols-[10rem_1fr] items-start"
      >
        <div class="flex md:flex-col items-center md:items-start gap-2 pt-0.5">
          <time class="font-mono text-[0.8rem] text-muted">{{ project.period }}</time>
          <span class="px-2 py-0.5 rounded bg-accentSoft text-accent font-mono text-[0.68rem] font-medium">
            {{ pick(content.categoryLabels[project.category]) }}
          </span>
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h2 class="font-display font-semibold text-[1.18rem] sm:text-[1.28rem] leading-snug text-ink break-words m-0">
              {{ pick(project.name) }}
            </h2>
            <span class="font-mono text-[0.68rem] px-2 py-0.5 rounded border border-line bg-panel text-muted shrink-0">
              {{ pick(project.status) }}
            </span>
          </div>

          <p class="text-[0.85rem] text-muted font-medium mt-1 mb-2.5 break-words">
            {{ pick(project.role) }}
          </p>

          <p class="text-[0.92rem] text-ink/85 leading-relaxed mt-0 mb-3 break-words">
            {{ pick(project.description) }}
          </p>

          <!-- Verified metrics -->
          <ul v-if="pick(project.metrics)?.length" class="flex flex-wrap gap-1.5 mb-3.5 list-none p-0 m-0">
            <li
              v-for="metric in pick(project.metrics)"
              :key="metric"
              class="font-mono text-[0.72rem] px-2.5 py-0.5 rounded bg-panel border border-line text-ink break-words"
            >
              {{ metric }}
            </li>
          </ul>

          <!-- Tech stack + verified links -->
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-2.5 border-t border-line/70">
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.72rem] text-muted">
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
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-line bg-panel text-[0.78rem] font-medium text-accent hover:border-accent transition-colors"
              >
                <span>{{ pick(link.label) }}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <span
              v-else
              class="font-mono text-[0.72rem] text-muted shrink-0"
            >
              {{ pick(content.ui.privateCode) }}
            </span>
          </div>
        </div>
      </article>
    </section>

    <footer class="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[0.84rem] text-muted">
      <p class="m-0 leading-relaxed">{{ pick(content.footer.note) }}</p>
      <div class="flex flex-wrap items-center gap-5 font-medium shrink-0">
        <a
          v-for="item in content.footer.links"
          :key="item.href"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          class="hover:text-accent transition-colors inline-flex items-center gap-1"
        >
          <span>{{ pick(item.label) }}</span>
          <span v-if="item.external" aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  </main>
</template>
