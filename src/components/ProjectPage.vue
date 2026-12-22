<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import type { Project } from '../data/projects'
import { flows, techGroups } from '../data/portfolioEvidence'
import Icon from './Icon.vue'
import FlowerMark from './FlowerMark.vue'
import SiteFooter from './SiteFooter.vue'
import ProjectTechChip from './ProjectTechChip.vue'

const props = defineProps<{ project?: Project }>()
function catalogReturn() {
  try {
    const value = sessionStorage.getItem('portfolio-catalog-return')
    if(value && /^\/(?:\?[^#]*)?#work$/.test(value))return value
  } catch {}
  return '/#work'
}
const returnHref = catalogReturn()
const active = ref('')
const galleryFilter = ref('Tất cả')
const galleryIndex = ref(0)
const gallery = computed(() => props.project?.gallery ?? [])
const groups = computed(() => ['Tất cả', ...new Set(gallery.value.map(x=>x.group || (x.mobile ? 'Điện thoại' : 'Giao diện')))])
const galleryItems = computed(() => gallery.value.filter(x=>galleryFilter.value==='Tất cả'||(x.group || (x.mobile ? 'Điện thoại':'Giao diện'))===galleryFilter.value))
const shot = computed(()=>galleryItems.value[galleryIndex.value])
const detailInfo = computed(() => props.project ? techGroups(props.project.slug, props.project.stack, props.project.category) : [])
const flow = computed(()=>props.project ? flows[props.project.slug]??[] : [])
const sections = computed(()=>[
  ...(gallery.value.length?[{id:'gallery-title',label:'Ảnh giao diện'}]:[]),
  ...(props.project?.highlights.length?[{id:'feature-title',label:'Tính năng'}]:[]),
  ...(flow.value.length?[{id:'luong-hoat-dong',label:'Luồng hoạt động'}]:[]),
  ...(detailInfo.value.length?[{id:'cong-nghe',label:'Công nghệ'}]:[]),
  ...(props.project?.video?[{id:'video-demo',label:'Video demo'}]:[]),
])
function measure(){
  const first=sections.value[0]?.id || ''
  active.value=sections.value.reduce((id,item)=>
    (document.getElementById(item.id)?.getBoundingClientRect().top??Infinity)<150 ? item.id:id,first)
}
function selectGroup(group:string){galleryFilter.value=group;galleryIndex.value=0}
function move(n:number){const total=galleryItems.value.length;if(total)galleryIndex.value=(galleryIndex.value+n+total)%total}
const video=ref<HTMLVideoElement>()
const nhipChapters=[
  [0,'Khách xem'],[28.417,'Lễ tân'],[82.667,'Hội viên'],[117,'PT'],[164.083,'Lớp nhóm'],[185.792,'Thay đổi gói'],[211.292,'Hồ sơ tập'],[241.333,'Thanh toán'],[269.75,'Quản lý'],[309.375,'Quản trị'],[327.625,'Bảo mật và phục hồi'],[366.625,'Tổng kết'],
] as const
function seek(time:number){if(video.value)video.value.currentTime=time}
function timecode(time:number){return Math.floor(time/60)+':'+String(Math.floor(time)%60).padStart(2,'0')}
onMounted(async()=>{
  if(props.project?.slug==='tro-tdmu'){
    const css=document.createElement('link');css.rel='stylesheet';css.href='/editions/tro-player-v1.css';document.head.append(css)
    const script=document.createElement('script');script.type='module';script.src='/editions/tro-player-v1.js';document.head.append(script)
  }
  await nextTick()
  measure()
  addEventListener('scroll',measure,{ passive:true })
  addEventListener('resize',measure)
})
onUnmounted(()=>{removeEventListener('scroll',measure);removeEventListener('resize',measure)})
</script>

<template>
  <a class="skip-link" href="#project-content">Đến nội dung chính</a>
  <header class="project-topbar ux-case-bar">
    <div class="project-wrap project-topbar-inner">
      <a class="project-back" :href="returnHref"><Icon name="left"/> Về danh sách dự án</a>
      <a class="project-home" href="/" aria-label="Trang chủ portfolio"><FlowerMark/> <span>Thế Phước</span></a>
    </div>
  </header>
  <main v-if="project" class="project-wrap project-page ux-case" id="project-content" tabindex="-1">
    <header class="ux-case-hero">
      <div>
        <p class="category">Hồ sơ dự án / {{ project.category==='Web'?'Website':project.category }}</p>
        <h1>{{ project.title }}</h1>
        <p class="ux-case-summary">{{ project.summary }}</p>
        <div class="ux-case-actions">
          <a v-if="project.repoUrl" class="btn secondary" :href="project.repoUrl"><Icon name="github"/> GitHub</a>
          <a v-if="project.demoUrl" class="btn primary" :href="project.demoUrl">{{ project.demoLabel || 'Mở demo' }} <Icon name="up-right"/></a>
          <a v-if="project.video" class="btn secondary" href="#video-demo"><Icon name="play"/> Video demo</a>
        </div>
        <p v-if="project.demoNote" class="case-note">{{ project.demoNote }}</p>
        <p v-if="project.role" class="ux-role"><b>Vai trò của mình</b> {{ project.role }}</p>
      </div>
      <figure v-if="project.cover" class="ux-case-image" :data-portrait="String(project.category==='Android')">
        <img :src="project.cover" :alt="project.coverAlt ?? project.title" width="1280" height="800" decoding="async" fetchpriority="high"/>
        <figcaption>{{ project.coverLabel || 'Ảnh giao diện dự án' }}</figcaption>
      </figure>
    </header>
    <div class="ux-case-content">
      <aside class="ux-case-index">
        <nav aria-label="Mục lục dự án"><h2>Trong dự án này</h2>
          <a v-for="item in sections" :key="item.id" :href="'#'+item.id" :aria-current="active===item.id ? 'location' : undefined">{{ item.label }}</a>
        </nav>
      </aside>
      <div class="ux-case-story">
        <section v-if="gallery.length" class="ux-case-section" aria-labelledby="gallery-title">
          <h2 id="gallery-title">Ảnh giao diện</h2>
          <div v-if="groups.length>2" class="ux-shot-filter" role="group" aria-label="Nhóm ảnh giao diện"><button v-for="group in groups" :key="group" type="button" :aria-pressed="galleryFilter===group" @click="selectGroup(group)">{{ group }}</button></div>
          <figure v-if="shot" class="ux-gallery-main">
            <a :href="shot.original || shot.src" target="_blank" rel="noopener" :aria-label="'Mở ảnh lớn: ' + shot.caption"><img :src="shot.src" :alt="shot.caption" :width="shot.width || 1280" :height="shot.height || 800" loading="lazy" decoding="async"/></a>
            <figcaption aria-live="polite"><span>{{ shot.caption }}</span><span>{{galleryIndex+1}} / {{galleryItems.length}}</span></figcaption>
          </figure>
          <div v-if="galleryItems.length>1" class="ux-gallery-controls">
            <button class="btn secondary" type="button" @click="move(-1)"><Icon name="left"/> Ảnh trước</button>
            <button class="btn secondary" type="button" @click="move(1)">Ảnh sau <Icon name="right"/></button>
          </div>
        </section>
        <section v-if="project.highlights.length" class="ux-case-section" aria-labelledby="feature-title">
          <h2 id="feature-title">Tính năng</h2>
          <ul class="ux-case-features"><li v-for="line in project.highlights" :key="line">{{ line }}</li></ul>
        </section>
        <section v-if="flow.length" class="ux-case-section" aria-labelledby="luong-hoat-dong">
          <h2 id="luong-hoat-dong">Luồng hoạt động</h2>
          <ol class="ux-flow"><li v-for="(step,i) in flow" :key="step"><span aria-hidden="true">{{i+1}}</span>{{step}}</li></ol>
          <details v-if="project.caseStudy?.length" class="ux-journey ux-technical-notes">
            <summary>Đọc thêm về cách triển khai</summary><div v-for="part in project.caseStudy" :key="part.title"><h3>{{ part.title }}</h3><p>{{ part.body }}</p></div>
          </details>
        </section>
        <section v-if="detailInfo.length" class="ux-case-section" aria-labelledby="cong-nghe">
          <h2 id="cong-nghe">Công nghệ</h2>
          <dl class="ux-tech-list"><div v-for="g in detailInfo" :key="g.title"><dt>{{ g.title }}</dt><dd><ul><li v-for="item in g.tags" :key="item"><ProjectTechChip :tag="item"/></li></ul></dd></div></dl>
        </section>
        <section v-if="project.video" id="video-demo" class="ux-case-section">
          <h2>Video demo</h2>
          <p class="ux-video-note">{{ project.video.label }}</p>
          <video ref="video" controls playsinline preload="metadata" :src="project.video.src" :poster="project.video.poster || project.cover" :aria-label="project.video.label">
            <track v-if="project.video.subs" kind="subtitles" label="Tiếng Việt" srclang="vi" :src="project.video.subs.replace(/\.srt$/,'.vtt')"/>
          </video>
          <template v-if="project.slug==='nhip-club'">
            <details class="ux-journey ux-chapters" open><summary>Mục lục video · 12 chương</summary><ol><li v-for="[time,title] in nhipChapters" :key="time"><button type="button" @click="seek(time)"><time>{{timecode(time)}}</time> {{title}}</button></li></ol></details>
            <a class="ux-inline" href="/project-media/nhip-club-demo/Nhip-Club-Demo.mp4">Xem bản tóm tắt 53 giây <Icon name="up-right"/></a>
          </template>
          <a v-if="project.video.subs" class="ux-inline" :href="project.video.subs" download>Tải phụ đề (SRT)</a>
        </section>
        <a class="ux-inline ux-back-bottom" :href="returnHref"><Icon name="left"/> Về danh sách dự án</a>
      </div>
    </div>
  </main>
  <main v-else class="project-wrap project-page ux-case ux-missing" id="project-content" tabindex="-1">
    <h1>Không tìm thấy dự án</h1><a class="btn primary" :href="returnHref">Về danh sách dự án</a>
  </main>
  <SiteFooter/>
</template>
