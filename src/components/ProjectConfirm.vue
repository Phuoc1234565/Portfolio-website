<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type { Project } from '../data/projects'
import { projectHref } from '../data/projectRoutes'

const dialog = ref<HTMLDialogElement>()
const project = ref<Project>()
let opener: HTMLElement | undefined
async function show(item: Project, trigger: HTMLElement) {
  opener = trigger
  project.value = item
  await nextTick()
  if (!dialog.value?.open) dialog.value?.showModal()
}
function rememberCatalog() {
  try { sessionStorage.setItem('portfolio-catalog-return', '/'+location.search+'#work') } catch {}
}
function close() { dialog.value?.close() }
function restore() { opener?.focus({ preventScroll: true }) }
defineExpose({ show })
</script>

<template>
  <dialog ref="dialog" class="project-confirm" aria-labelledby="confirm-title" aria-describedby="confirm-description"
    @close="restore" @click="($event.target === dialog) && close()">
    <section v-if="project" class="confirm-content">
      <p class="category">Hồ sơ dự án · {{ project.category }}</p>
      <h2 id="confirm-title">Mở {{ project.title }}?</h2>
      <p id="confirm-description">Xem ảnh, công nghệ và cách dự án hoạt động trên trang chi tiết riêng.</p>
      <div class="confirm-actions">
        <button class="btn secondary" type="button" autofocus @click="close">Hủy</button>
        <a class="btn primary" :href="projectHref(project.slug)" @click="rememberCatalog">Xác nhận mở</a>
      </div>
    </section>
  </dialog>
</template>
