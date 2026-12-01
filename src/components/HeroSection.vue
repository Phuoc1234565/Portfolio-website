<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import portrait from '../assets/portrait.jpg'
import { profile } from '../data/profile'
import HeroScene from './scene/HeroScene.vue'
import Planetarium from './scene/Planetarium.vue'
import MiniGalaxies from './scene/MiniGalaxies.vue'
import '../styles/hero.css'

const photo = ref<HTMLElement>()
let observer: IntersectionObserver | undefined
onMounted(() => {
  if (!photo.value || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(([entry]) => photo.value?.classList.toggle('is-offscreen', !entry.isIntersecting))
  observer.observe(photo.value)
})
onUnmounted(() => observer?.disconnect())


const cvUrl = import.meta.env.VITE_PUBLIC_CV === 'verified'
  ? import.meta.env.BASE_URL + 'cv/nguyen-the-phuoc-cv.pdf'
  : undefined
</script>

<template>
  <section id="about" class="intro-spread" aria-labelledby="hero-title">
    <div class="spread-copy">
      <p class="spread-salute">Xin chào, mình là</p>
      <h1 id="hero-title" :aria-label="profile.fullName">
        <span class="name-line">Nguyễn</span>
        <em class="name-line">{{ profile.name }}</em>
      </h1>
      <p class="spread-bio">Mình là sinh viên Công nghệ thông tin tại Đại học Thủ Dầu Một, thích xây website, ứng dụng Android và game 2D.</p>
      <div class="hero-actions flex flex-wrap gap-3">
        <a class="btn primary" href="#work">Khám phá dự án</a>
        <a v-if="cvUrl" class="btn secondary" :href="cvUrl" download="Nguyen-The-Phuoc-CV.pdf">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
          Tải CV (PDF)
        </a>
      </div>
    </div>
    <figure ref="photo" class="spread-photo galaxy-panel">
      <div class="photo-glow" aria-hidden="true"></div>
      <div class="photo-orbits" aria-hidden="true"></div>
      <svg class="galaxy-fallback" aria-hidden="true" viewBox="0 0 400 400" fill="none">
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <g transform="rotate(0 200 200)"><path d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#74efc8" stroke-width="17" opacity=".15"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#a6ffe1" stroke-width="3.1" stroke-dasharray=".15 .66 1.1 .8 .18 .48" opacity=".8"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#fff0b7" stroke-width="1.15" stroke-dasharray=".19 .57" opacity=".69"/></g>
          <g transform="rotate(90 200 200)"><path d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#9198ee" stroke-width="17" opacity=".15"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#bdc3ff" stroke-width="3.1" stroke-dasharray=".15 .66 1.1 .8 .18 .48" opacity=".8"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#fff0b7" stroke-width="1.15" stroke-dasharray=".19 .57" opacity=".69"/></g>
          <g transform="rotate(180 200 200)"><path d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#74efc8" stroke-width="17" opacity=".15"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#a6ffe1" stroke-width="3.1" stroke-dasharray=".15 .66 1.1 .8 .18 .48" opacity=".8"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#fff0b7" stroke-width="1.15" stroke-dasharray=".19 .57" opacity=".69"/></g>
          <g transform="rotate(270 200 200)"><path d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#9198ee" stroke-width="17" opacity=".15"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#bdc3ff" stroke-width="3.1" stroke-dasharray=".15 .66 1.1 .8 .18 .48" opacity=".8"/><path pathLength="100" d="M200 196 C181 184 187 167 208 161 C239 153 263 179 260 211 C257 256 208 281 162 259 C104 231 103 168 132 117 C169 55 255 45 320 82 C392 124 413 214 375 292" stroke="#fff0b7" stroke-width="1.15" stroke-dasharray=".19 .57" opacity=".69"/></g>
        </g>
      </svg>
      <MiniGalaxies/>
      <HeroScene/>
      <div class="cosmic-atmosphere" aria-hidden="true">
        <i class="cosmic-mist"></i>
        <i class="cosmic-star" style="--star-x:12%;--star-y:14%;--star-time:4s;--star-delay:-2s"></i>
        <i class="cosmic-star" style="--star-x:33%;--star-y:8%;--star-time:3s;--star-delay:-1s"></i>
        <i class="cosmic-star" style="--star-x:57%;--star-y:17%;--star-time:3.7s;--star-delay:-2.1s"></i>
        <i class="cosmic-star" style="--star-x:80%;--star-y:15%;--star-time:4.7s;--star-delay:-2s"></i>
        <i class="cosmic-star" style="--star-x:91%;--star-y:32%;--star-time:3.2s;--star-delay:-0.4s"></i>
        <i class="cosmic-star" style="--star-x:85%;--star-y:70%;--star-time:3.9s;--star-delay:-2.4s"></i>
        <i class="cosmic-star" style="--star-x:75%;--star-y:86%;--star-time:3.4s;--star-delay:-1.1s"></i>
        <i class="cosmic-star" style="--star-x:49%;--star-y:92%;--star-time:4.1s;--star-delay:-3s"></i>
        <i class="cosmic-star" style="--star-x:19%;--star-y:77%;--star-time:3.4s;--star-delay:-0.7s"></i>
        <i class="cosmic-star" style="--star-x:8%;--star-y:56%;--star-time:3.2s;--star-delay:-1.9s"></i>
        <i class="cosmic-comet" style="--comet-x:11%;--comet-y:18%;--comet-delay:-4.4s"></i>
        <i class="cosmic-comet" style="--comet-x:61%;--comet-y:66%;--comet-delay:-.8s"></i>
      </div>
      <Planetarium/>
      <div class="photo-mat"><img :src="portrait" :alt="'Chân dung ' + profile.fullName" width="460" height="460" fetchpriority="high"/></div>
      <figcaption class="photo-index">Web · Android · Game 2D</figcaption>
    </figure>
  </section>
</template>
