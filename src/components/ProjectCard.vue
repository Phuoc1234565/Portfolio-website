<script setup lang="ts">
import type { Project } from '../data/projects'
import Icon from './Icon.vue'
defineProps<{ project: Project; revealIndex: number }>()
const emit = defineEmits<{ detail: [project: Project, trigger: HTMLElement] }>()
function openCard(event: MouseEvent, project: Project) {
  if (!(event.target instanceof Element) || event.target.closest('a,button')) return
  const button = (event.currentTarget as HTMLElement).querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')
  if (button) emit('detail', project, button)
}
</script>
<template>
  <article class="project-card" :data-project="project.slug" :data-kind="project.category.toLowerCase()" v-reveal="revealIndex" @click="openCard($event, project)">
    <div v-if="!project.cover" class="project-symbol" :class="project.category.toLowerCase()"><Icon :name="project.category === 'Android' ? 'scan' : project.slug === 'fruit' ? 'fruit' : 'book'"/></div>
    <div class="project-copy">
      <p class="category"><span v-if="project.featured" class="category-mark" aria-hidden="true"></span>{{ project.featured ? 'Tiêu điểm' + ' / ' : '' }}{{ project.category }}</p>
      <h3>{{ project.title }}</h3><p class="summary">{{ project.summary }}</p>
      <div v-if="project.stack.length" class="tags"><span v-for="tag in project.stack" :key="tag">{{ tag }}</span></div>
      <div class="project-actions flex flex-wrap items-center">
        <button class="text-button" type="button" aria-haspopup="dialog" :aria-label="'Xem chi tiết ' + project.title" @click="emit('detail', project, $event.currentTarget as HTMLElement)">Xem chi tiết</button>
        <a v-if="project.demoUrl" class="text-link" :href="project.demoUrl">Mở demo</a>
        <a v-if="project.repoUrl" class="text-link" :href="project.repoUrl"><Icon name="github"/>GitHub</a>
      </div>
    </div>
    <figure v-if="project.cover" class="project-cover">
      <img :src="project.cover" :alt="project.coverAlt ?? ''" width="1280" height="850" loading="lazy" decoding="async"/>
    </figure>
  </article>
</template>
