<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ProjectPage from './components/ProjectPage.vue'
import { projects } from './data/projects'
import './styles/project-page.css'

const detailRoute = location.pathname.startsWith('/du-an/')
const detailPath = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '')
const activeProject = detailRoute ? projects.find(item => detailPath === '/du-an/' + item.slug) : undefined
if (activeProject) document.title = activeProject.title + ' · Nguyễn Thế Phước'
import { skills } from './data/skills'

const system = window.matchMedia('(prefers-reduced-motion: reduce)')
const motion = new URLSearchParams(location.search).get('motion')
const reduced = ref(false)
function syncMotion() {
  reduced.value = motion === 'reduce' || (motion !== 'full' && system.matches)
  document.documentElement.dataset.paused = String(reduced.value)
  if (detailRoute) {
    try { document.documentElement.dataset.theme = localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light' } catch {}
  }
}
syncMotion()
onUnmounted(() => system.removeEventListener('change', syncMotion))
onMounted(() => {
  system.addEventListener('change', syncMotion)
  // Vite mounts the sections after the browser first resolves a deep link.
  const target = document.getElementById(location.hash.slice(1))
  if (target instanceof HTMLDetailsElement) target.open = true
  target?.scrollIntoView({ behavior: 'instant' })
})
</script>
<template>
  <ProjectPage v-if="detailRoute" :project="activeProject"/>
  <template v-else>
  <a class="skip-link" href="#main">Đến nội dung chính</a>
  <div id="top"></div><SiteHeader/>
  <main id="main" tabindex="-1">
    <HeroSection :reduced="reduced" tabindex="-1"/>
    <ProjectsSection/>
    <section id="stack" tabindex="-1" class="ux-skills section" aria-labelledby="skills-title">
      <div class="wrap ux-skills-layout">
        <div>
          <div class="ux-heading"><p class="category">Công nghệ</p><h2 id="skills-title">Kỹ năng &amp; công cụ</h2><p>Những công nghệ mình dùng để làm web, ứng dụng Android và xử lý dữ liệu.</p></div>
          <details id="journey" class="ux-journey"><summary>Hành trình học tập</summary><ol>
            <li>Học lập trình và cơ sở dữ liệu tại Đại học Thủ Dầu Một.</li>
            <li>Phát triển ứng dụng Android và thử nghiệm gameplay 2D.</li>
            <li>Xây website có đăng nhập, phân quyền và kiểm thử luồng người dùng.</li>
          </ol></details>
        </div>
        <div class="ux-skill-groups">
          <section v-for="group in skills" :key="group.title" class="ux-skill-row">
            <div><h3>{{ group.title }}</h3><p>{{ group.note }}</p></div>
            <ul><li v-for="item in group.items" :key="item.name"><img :src="item.icon" alt="" width="20" height="20" loading="lazy"/>{{ item.name }}</li></ul>
          </section>
        </div>
      </div>
    </section>
  </main>
  <SiteFooter/>
  </template>
</template>
