<script setup lang="ts">
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ProjectPage from './components/ProjectPage.vue'
import { projects } from './data/projects'
import './styles/project-page.css'

const detailRoute = location.pathname.startsWith('/du-an/')
const detailPath = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '')
const activeProject = detailRoute ? projects.find(item => detailPath === '/du-an/' + item.slug) : undefined
if (activeProject) document.title = activeProject.title + ' · Nguyễn Thế Phước'

const titles = {
  about: document.title,
  work: 'Tất cả dự án · Nguyễn Thế Phước',
  stack: 'Kỹ năng & công cụ · Nguyễn Thế Phước',
  contact: 'Liên hệ · Nguyễn Thế Phước',
}
function currentView(): keyof typeof titles {
  switch (location.hash) {
    case '#work': return 'work'
    case '#journey':
    case '#stack': return 'stack'
    case '#contact': return 'contact'
    default: return 'about'
  }
}
const page = ref(currentView())
function focusContent() {
  const main = document.getElementById('main')
  main?.focus({ preventScroll: true })
  main?.scrollIntoView({ behavior: 'instant' })
}
async function navigate(event?: HashChangeEvent) {
  if (detailRoute) return
  page.value = currentView()
  if (page.value !== 'work' && event) {
    const url = new URL(location.href)
    url.searchParams.delete('loai')
    url.searchParams.delete('tim')
    history.replaceState(history.state, '', url)
  }
  document.title = titles[page.value]
  await nextTick()
  const target = document.getElementById(location.hash.slice(1))
  if (target instanceof HTMLDetailsElement) target.open = true
  if (event) document.getElementById('main')?.focus({ preventScroll: true })
  if (location.hash === '#journey' || location.hash === '#featured') {
    target?.scrollIntoView({ behavior: 'instant' })
  } else if (event || location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
}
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
onMounted(() => {
  system.addEventListener('change', syncMotion)
  window.addEventListener('hashchange', navigate)
  navigate()
})
onUnmounted(() => {
  system.removeEventListener('change', syncMotion)
  window.removeEventListener('hashchange', navigate)
})
</script>

<template>
  <ProjectPage v-if="detailRoute" :project="activeProject"/>
  <template v-else>
    <a class="skip-link" href="#main" @click.prevent="focusContent">Đến nội dung chính</a>
    <div id="top"></div>
    <SiteHeader :active="page"/>
    <main id="main" tabindex="-1">
      <template v-if="page === 'about'">
        <HeroSection :reduced="reduced" tabindex="-1"/>
        <ProjectsSection :catalog="false"/>
      </template>
      <ProjectsSection v-else-if="page === 'work'" catalog/>
      <SkillsSection v-else-if="page === 'stack'"/>
      <ContactSection v-else/>
    </main>
    <SiteFooter :current="page"/>
  </template>
</template>
