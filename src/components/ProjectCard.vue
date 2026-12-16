<script setup lang="ts">
import type { Project } from '../data/projects'
import Icon from './Icon.vue'
defineProps<{ project: Project; revealIndex: number }>()
const emit = defineEmits<{ detail: [project: Project, trigger: HTMLElement] }>()
</script>

<template>
  <article class="ux-project-row" :data-project="project.slug" :data-kind="project.category.toLowerCase()">
    <div class="ux-thumb">
      <img v-if="project.cover" :src="project.cover" :alt="''" width="320" height="210" loading="lazy" decoding="async" />
      <Icon v-else :name="project.category === 'Android' ? 'device' : 'code'"/>
    </div>
    <div class="ux-project-copy">
      <p class="category">{{ project.category==='Web'?'Website':project.category }}</p>
      <h4>{{ project.title }}</h4>
      <p class="ux-project-summary">{{ project.summary }}</p>
      <p class="ux-compact-stack" v-if="project.stack.length">{{ project.stack.slice(0,4).join(' · ') }}</p>
    </div>
    <button class="ux-row-button" type="button" aria-haspopup="dialog" :aria-label="'Xem chi tiết ' + project.title" @click="emit('detail',project,$event.currentTarget as HTMLElement)">Xem chi tiết <Icon name="up-right"/></button>
  </article>
</template>
