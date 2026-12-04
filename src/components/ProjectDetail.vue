<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type { Project } from '../data/projects'
import Icon from './Icon.vue'

const dialog = ref<HTMLDialogElement>()
const project = ref<Project>()
let opener: HTMLElement | undefined
async function show(item: Project, trigger: HTMLElement) {
  opener = trigger
  project.value = item
  await nextTick()
  dialog.value?.showModal()
  dialog.value?.scrollTo(0, 0)
}
function restore() { opener?.focus({ preventScroll: true }) }
defineExpose({ show })
</script>
<template>
  <dialog ref="dialog" aria-labelledby="detail-title" @close="restore" @click="($event.target === dialog) && dialog?.close()">
    <article v-if="project" class="detail">
      <div class="flex items-center justify-between"><span class="category">{{ project.category }}</span><button type="button" autofocus class="icon-btn" aria-label="Đóng chi tiết" @click="dialog?.close()"><Icon name="close"/></button></div>
      <h2 id="detail-title">{{ project.title }}</h2>
      <p>{{ project.summary }}</p>
      <div v-if="project.gallery?.length" class="project-gallery" aria-label="Ảnh chụp ứng dụng">
        <figure v-for="shot in project.gallery" :key="shot.src">
          <a :href="shot.src" target="_blank" rel="noopener" :aria-label="'Mở ảnh: ' + shot.caption">
            <img :src="shot.src" :alt="shot.caption" width="720" height="1280" loading="lazy" decoding="async"/>
          </a>
          <figcaption>{{ shot.caption }}</figcaption>
        </figure>
      </div>
      <section v-for="part in project.caseStudy" :key="part.title"><h3>{{part.title}}</h3><p>{{part.body}}</p></section><a v-if="project.slug === 'fantasy'" class="more-link" href="https://github.com/Phuoc1234565/Game-2D-Fantasy-RPG-/commit/c1a161cfaa57e49c28830d9e3ee78cf90383c9d7">Xem thay đổi ở GĐ2</a><template v-if="project.role"><h3>Vai trò của mình</h3><p>{{ project.role }}</p></template>
      <template v-if="project.highlights.length">
        <h3>Điểm kỹ thuật</h3><ul class="details-list"><li v-for="item in project.highlights" :key="item">{{ item }}</li></ul>
      </template>
      <div v-if="project.stack.length" class="tags"><span v-for="tag in project.stack" :key="tag">{{ tag }}</span></div>
      <div class="flex flex-wrap gap-3">
        <a v-if="project.demoUrl" class="btn primary" :href="project.demoUrl">Mở demo</a>
        <a v-if="project.repoUrl" class="btn secondary" :href="project.repoUrl"><Icon name="github"/>GitHub</a>
      </div>
      <small v-if="project.demoNote">{{ project.demoNote }}</small>
    </article>
  </dialog>
</template>
