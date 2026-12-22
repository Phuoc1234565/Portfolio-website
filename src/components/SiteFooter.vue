<script setup lang="ts">
import { profile } from '../data/profile'
import Icon from './Icon.vue'

defineProps<{ current?: string }>()
function top() {
  const main = document.querySelector('main')
  main?.focus({preventScroll:true})
  window.scrollTo(0, 0)
}
</script>
<template>
  <footer class="copyright" :class="{ studio:current === 'contact' }">
    <div class="wrap">
      <small>© {{ profile.fullName }}</small>
      <nav aria-label="Cuối trang">
        <a v-if="current !== 'contact'" href="/#contact">Liên hệ</a>
        <a v-if="current !== 'about'" href="/#about">Giới thiệu</a>
        <button v-if="current !== 'contact'" type="button" @click="top">Về đầu trang <Icon name="up"/></button>
      </nav>
    </div>
  </footer>
</template>
<style scoped>
.copyright { background:#152f26; color:#eff7eb }
.studio { background:#0b211b; border-top:1px solid #e3ffdb24 }
.wrap,nav,a,button { display:flex; align-items:center; flex-wrap:wrap }
.wrap { gap:.15rem 1.5rem; justify-content:space-between; min-height:5rem; padding-block:.75rem }
small,a,button { font-size:.9rem; font-weight:600 }
small { color:#c6d8cc; font-weight:480 }
nav { gap:0 1.35rem }
a,button { min-height:44px; gap:.4rem }
button .icon { width:1rem; height:1rem }
a:hover,button:hover { color:#d3ffa3; text-decoration:underline; text-underline-offset:.24rem }
.copyright :is(a,button):focus-visible { outline-color:#d3ffa3 }
@media(max-width:550px) { nav { gap:0 1rem } .wrap { padding-top:1.2rem } }
</style>
