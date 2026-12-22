<script setup lang="ts">
import Icon from './Icon.vue'
import { computed, defineAsyncComponent } from 'vue'
import portrait from '../assets/portrait.jpg'
import { profile } from '../data/profile'
import '../styles/hero.css'

const props = defineProps<{ reduced: boolean }>()
const HeroScene = defineAsyncComponent(() => import('./scene/HeroScene.vue'))
const Planetarium = defineAsyncComponent(() => import('./scene/Planetarium.vue'))
const cv = computed(() => import.meta.env.VITE_PUBLIC_CV === 'verified'
  ? '/cv/nguyen-the-phuoc-cv.pdf'
  : import.meta.env.VITE_PUBLIC_CV_URL || undefined)
</script>

<template>
  <section id="about" class="intro-spread ux-intro" aria-labelledby="hero-title">
    <div class="spread-copy">
      <p class="spread-salute"><span aria-hidden="true"></span> Portfolio cá nhân</p>
      <h1 id="hero-title"><span class="name-line">Nguyễn</span><span class="name-line">{{ profile.name }}</span></h1>
      <p class="spread-bio">Sinh viên Công nghệ thông tin tại Đại học Thủ Dầu Một. Mình xây website, ứng dụng Android và game 2D.</p>
      <div class="hero-actions">
        <a class="btn primary" href="#featured">Xem dự án <Icon name="down"/></a>
        <a v-if="cv" class="btn secondary" :href="cv" download="Nguyen-The-Phuoc-CV.pdf">Tải CV <Icon name="up-right"/></a>
        <a class="btn secondary" :href="profile.github">GitHub <Icon name="up-right"/></a>
      </div>
    </div>
    <figure class="spread-photo galaxy-panel ux-orbit">
      <div class="orbit-etching" aria-hidden="true"><i></i><i></i><i></i></div>
      <template v-if="!props.reduced"><HeroScene/><Planetarium/></template>
      <div class="photo-mat"><img :src="portrait" :alt="'Chân dung ' + profile.fullName" width="460" height="460" fetchpriority="high"/></div>
      <figcaption class="photo-index"><span>NGUYỄN THẾ PHƯỚC</span><span>Web / Android / Game</span></figcaption>
    </figure>
  </section>
</template>
