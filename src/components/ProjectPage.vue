<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../data/projects'
import FantasyMap from './FantasyMap.vue'
import FlowerMark from './FlowerMark.vue'
import Icon from './Icon.vue'
import ProjectTechChip from './ProjectTechChip.vue'
import SiteFooter from './SiteFooter.vue'
import '../styles/project-page.css'

const props = defineProps<{ project?: Project }>()
const languages = new Set(['Java', 'JavaScript', 'TypeScript', 'C#', 'Python', 'SQL', 'GDScript'])
const stack = computed(() => props.project?.stack ?? [])
const code = computed(() => stack.value.filter(tag => languages.has(tag)))
const tech = computed(() => stack.value.filter(tag => !languages.has(tag)))
</script>

<template>
  <a class="skip-link" href="#project-content">Đến nội dung chính</a>
  <header class="project-topbar">
    <div class="project-wrap project-topbar-inner">
      <a class="project-back" href="/#about"><span aria-hidden="true">←</span> Quay lại trang giới thiệu</a>
      <a class="project-home" href="/" aria-label="Trang chủ portfolio"><FlowerMark/> <span>Thế Phước</span></a>
    </div>
  </header>
  <main v-if="project" class="project-wrap project-page" id="project-content" tabindex="-1">
    <header class="case-hero">
      <div class="case-intro">
        <p class="category">Hồ sơ dự án <span aria-hidden="true">/</span> {{ project.category }}</p>
        <h1>{{ project.title }}</h1>
        <p class="case-summary">{{ project.summary }}</p>
        <div class="case-actions">
          <a v-if="project.repoUrl" class="btn secondary" :href="project.repoUrl"><Icon name="github"/> GitHub</a>
          <a v-if="project.demoUrl" class="btn primary" :href="project.demoUrl">Mở demo</a>
          <a v-if="project.video" class="btn primary" href="#video-demo">Xem video demo</a>
        </div>
        <p v-if="project.demoNote" class="case-note">{{ project.demoNote }}</p>
      </div>
      <figure v-if="project.cover" class="case-visual" :class="{ phone: project.slug === 'music-app' }">
        <img :src="project.cover" :alt="project.coverAlt ?? project.title" decoding="async" fetchpriority="high" />
        <figcaption>Ảnh giao diện dự án</figcaption>
      </figure>
      <div v-else-if="project.slug === 'fantasy'" class="case-visual case-diagram"><FantasyMap/></div>
      <figure v-else class="case-visual case-placeholder">
        <Icon :name="project.category === 'Android' ? 'scan' : project.slug === 'fruit' ? 'fruit' : 'book'"/>
        <strong>{{ project.title }}</strong>
        <figcaption>Hình minh họa · {{ project.category }}</figcaption>
      </figure>
    </header>

    <div class="case-body">
      <div class="case-story">
        <section v-if="project.gallery?.length" class="case-section" aria-labelledby="gallery-title">
          <h2 id="gallery-title">Ảnh giao diện</h2>
          <div class="case-gallery">
            <figure v-for="shot in project.gallery" :key="shot.src">
              <a :href="shot.src" target="_blank" rel="noopener" :aria-label="'Mở ảnh: ' + shot.caption">
                <img :src="shot.src" :alt="shot.caption" width="720" height="1280" loading="lazy" decoding="async"/>
              </a>
              <figcaption>{{ shot.caption }}</figcaption>
            </figure>
          </div>
        </section>
        <section v-if="project.highlights.length || project.caseStudy?.length" class="case-section" aria-labelledby="feature-title">
          <h2 id="feature-title">Tính năng &amp; cách hoạt động</h2>
          <ul v-if="project.highlights.length" class="case-features"><li v-for="line in project.highlights" :key="line">{{ line }}</li></ul>
          <div v-if="project.caseStudy?.length" class="case-chapters">
            <article v-for="part in project.caseStudy" :key="part.title"><h3>{{ part.title }}</h3><p>{{ part.body }}</p></article>
          </div>
        </section>
        <section v-if="project.video" id="video-demo" class="case-section">
          <h2>Video demo</h2>
          <video controls playsinline preload="metadata" :src="project.video.src" :poster="project.cover" :aria-label="project.video.label"></video>
          <p class="case-note">{{ project.video.label }}</p>
        </section>
      </div>
      <aside class="case-meta" aria-label="Thông tin kỹ thuật">
        <div v-if="code.length"><h2><span class="case-meta-heading-mark case-meta-heading-mark--green" aria-hidden="true"><Icon name="code"/></span>Ngôn ngữ</h2><ul><li v-for="tag in code" :key="tag" class="case-chip-item"><ProjectTechChip :tag="tag"/></li></ul></div>
        <div v-if="tech.length"><h2><span class="case-meta-heading-mark case-meta-heading-mark--blue" aria-hidden="true"><Icon name="layers"/></span>Công nghệ</h2><ul><li v-for="tag in tech" :key="tag" class="case-chip-item"><ProjectTechChip :tag="tag"/></li></ul></div>
        <div v-if="project.role"><h2><span class="case-meta-heading-mark case-meta-heading-mark--violet" aria-hidden="true"><Icon name="person"/></span>Vai trò của mình</h2><p>{{ project.role }}</p></div>
        <div v-if="project.slug === 'fantasy'"><h2><span class="case-meta-heading-mark case-meta-heading-mark--green" aria-hidden="true"><Icon name="route"/></span>Tiến độ</h2><a class="more-link" href="https://github.com/Phuoc1234565/Game-2D-Fantasy-RPG-/commit/c1a161cfaa57e49c28830d9e3ee78cf90383c9d7">Xem thay đổi ở GĐ2</a></div>
        <div v-if="!project.video"><h2><span class="case-meta-heading-mark case-meta-heading-mark--amber" aria-hidden="true"><Icon name="video"/></span>Video demo</h2><p>Chưa có video công khai cho dự án này.</p></div>
      </aside>
    </div>
  </main>
  <main v-else class="project-wrap project-page" id="project-content" tabindex="-1">
    <h1>Không tìm thấy dự án</h1><p><a class="more-link" href="/#work">Xem danh sách dự án</a></p>
  </main>
  <SiteFooter/>
</template>
