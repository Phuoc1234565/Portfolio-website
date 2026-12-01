<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { profile } from '../data/profile'
import Icon from './Icon.vue'
import FlowerMark from './FlowerMark.vue'

const links = [
  { id: 'about', title: 'Giới thiệu' }, { id: 'work', title: 'Dự án' },
  { id: 'stack', title: 'Kỹ năng' }, { id: 'contact', title: 'Liên hệ' },
]
const active = ref('about')
const open = ref(false)
const dark = ref(false)
const progress = ref(0)
const toggle = ref<HTMLButtonElement>()
const header = ref<HTMLElement>()
let frame = 0
let resize: ResizeObserver | undefined
const desktop = matchMedia('(min-width: 760px)')

function measure() {
  frame = 0
  const max = document.documentElement.scrollHeight - innerHeight
  progress.value = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
  const boundary = (header.value?.offsetHeight ?? 72) + Math.min(110, innerHeight * .14)
  active.value = progress.value >= .998 ? 'contact' : links.reduce((id, link) =>
    (document.getElementById(link.id)?.getBoundingClientRect().top ?? Infinity) <= boundary ? link.id : id, 'about')
}
function scheduleMeasure() {
  if (!frame) frame = requestAnimationFrame(measure)
}
function closeMenu(restore = false) {
  if (!open.value) return
  open.value = false
  if (restore) nextTick(() => toggle.value?.focus())
}
function escape(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu(true)
}
function outside(event: Event) {
  if (event.target instanceof Node && !header.value?.contains(event.target)) closeMenu()
}
function follow(id: string) {
  if (open.value) {
    closeMenu()
    nextTick(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }
}
function applyTheme() {
  document.documentElement.dataset.theme = dark.value ? 'dark' : 'light'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark.value ? '#122922' : '#f8f7ef')
}
function changeTheme() {
  dark.value = !dark.value
  applyTheme()
  try { localStorage.setItem('portfolio-theme', dark.value ? 'dark' : 'light') } catch {}
}
function breakpointChanged() { closeMenu() }
onMounted(() => {
  try { dark.value = localStorage.getItem('portfolio-theme') === 'dark' } catch {}
  applyTheme()
  measure()
  window.addEventListener('scroll', scheduleMeasure, { passive: true })
  window.addEventListener('resize', scheduleMeasure)
  document.addEventListener('keydown', escape)
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
  desktop.addEventListener('change', breakpointChanged)
  if ('ResizeObserver' in window) {
    resize = new ResizeObserver(scheduleMeasure)
    resize.observe(document.body)
  }
})
onUnmounted(() => {
  window.removeEventListener('scroll', scheduleMeasure)
  window.removeEventListener('resize', scheduleMeasure)
  document.removeEventListener('keydown', escape)
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
  desktop.removeEventListener('change', breakpointChanged)
  resize?.disconnect()
  cancelAnimationFrame(frame)
})
</script>
<template>
  <header ref="header" class="site-header">
    <div class="wrap header-inner flex items-center">
      <a class="brand inline-flex items-center" href="#top" @click="closeMenu()"><FlowerMark/>{{ profile.name }}</a>
      <nav id="site-nav" :class="{ open }" aria-label="Điều hướng chính">
        <a v-for="link in links" :key="link.id" :href="'#'+link.id" :aria-current="active === link.id ? 'location' : undefined" @click="follow(link.id)">{{ link.title }}</a>
      </nav>
      <button class="theme icon-btn" type="button" aria-label="Giao diện tối" :aria-pressed="dark" @click="changeTheme"><Icon :name="dark ? 'sun' : 'moon'"/></button>
      <button ref="toggle" class="menu icon-btn" type="button" aria-controls="site-nav" :aria-expanded="open" :aria-label="open ? 'Đóng menu' : 'Mở menu'" @click="open = !open"><Icon :name="open ? 'close' : 'menu'"/></button>
    </div>
    <div class="progress" aria-hidden="true" :style="{ transform: 'scaleX(' + progress + ')' }"></div>
  </header>
</template>
