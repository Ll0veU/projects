<script setup>
import content from './content.json'
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <SiteHeader />
  <main class="shell">
    <header class="pt-[6vw] pb-[4vw] max-w-read">
      <p class="eyebrow">Selected work</p>
      <h1 class="font-display font-bold leading-[0.9] tracking-tightest text-[clamp(3.5rem,8vw,7rem)] m-0">
        {{ content.headline[0] }}<br>
        <em class="not-italic text-accent">{{ content.headline[1] }}</em>
      </h1>
      <p class="lede">{{ content.intro }}</p>
    </header>

    <section class="project-list border-t border-line">
      <a v-for="project in content.projects" :key="project.name"
        :href="project.url"
        class="project-card grid gap-4 md:grid-cols-[2.5rem_1fr_1.5rem] items-start border-b border-line py-8 group transition-all duration-200 ease-expo hover:text-accent hover:translate-x-1.5">
        <span class="card-index">↗</span>
        <div>
          <h2 class="font-display font-medium text-[2rem] mb-2 group-hover:text-accent transition-colors duration-200">{{ project.name }}</h2>
          <p class="text-muted leading-relaxed max-w-[42rem]">{{ project.description }}</p>
          <small class="block mt-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-acid">{{ project.stack }}</small>
        </div>
        <b class="text-[1.2rem] font-normal self-start">↗</b>
      </a>
    </section>
  </main>
</template>
