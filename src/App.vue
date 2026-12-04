<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ProjectPage from './components/ProjectPage.vue'
import { projects } from './data/projects'
import './styles/project-page.css'

const detailRoute = location.pathname.startsWith('/du-an/')
const activeProject = detailRoute ? projects.find(item => location.pathname.replace(/\/$/, '') === '/du-an/' + item.slug) : undefined
if (activeProject) document.title = activeProject.title + ' · Nguyễn Thế Phước'
import { skills } from './data/skills'

const system = window.matchMedia('(prefers-reduced-motion: reduce)')
// The portfolio's canonical URL opens with full motion. Reduced and system modes remain available by URL.
const motion = new URLSearchParams(location.search).get('motion')
function syncMotion() { document.documentElement.dataset.paused = String(motion === 'reduce' || (motion === 'system' && system.matches)) }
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
    <HeroSection tabindex="-1"/>
    <ProjectsSection/>
    <section id="stack" tabindex="-1" class="skills section" aria-labelledby="skills-title">
      <div class="wrap skill-layout grid lg:grid-cols-2">
        <div v-reveal>
          <h2 id="skills-title" class="display">Kỹ năng <em>&amp; công cụ.</em></h2>
          <p class="section-note">Những công nghệ mình dùng để làm web, phát triển ứng dụng và xử lý dữ liệu.</p>
          <details id="journey"><summary>Hành trình học tập</summary><ol>
            <li>Học lập trình và cơ sở dữ liệu tại Đại học Thủ Dầu Một.</li>
            <li>Thực hành với camera Android, giao diện ứng dụng và thao tác trong game 2D.</li>
            <li>Đưa Thư viện trắc nghiệm lên Vercel để học viên có thể ôn tập trực tuyến.</li>
          </ol></details>
        </div>
        <div class="skill-groups">
          <div v-for="(group, index) in skills" :key="group.title" v-reveal="index" class="skill-row"><h3>{{ group.title }}</h3>
            <ul class="flex flex-wrap"><li v-for="item in group.items" :key="item.name"><img :src="item.icon" alt="" width="22" height="22" loading="lazy"/>{{ item.name }}</li></ul>
          </div>
        </div>
      </div>
    </section>
  </main>
  <SiteFooter/>
  </template>
</template>
