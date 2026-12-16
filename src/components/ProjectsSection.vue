<script setup lang="ts">
import Icon from './Icon.vue'
import { computed, ref, watch } from 'vue'
import { projects, type Project } from '../data/projects'
import { profile } from '../data/profile'
import ProjectCard from './ProjectCard.vue'
import ProjectConfirm from './ProjectConfirm.vue'
import '../styles/projects.css'

const groups = ['Tất cả', ...new Set(projects.map(p=>p.category))]
const params = new URLSearchParams(location.search)
const initial = params.get('loai') || ''
const selected = ref(groups.includes(initial) ? initial : 'Tất cả')
const query = ref(params.get('tim') || '')
const spotlight = projects.find(p=>p.slug==='nhip-club')!
const normalized = (s:string) => s.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim()
const matching = computed(() => {
  const needle = normalized(query.value)
  return projects.filter(p => {
    const haystack = normalized([p.title,p.slug,p.summary,p.category,...p.stack].join(' '))
    return !needle || needle.split(' ').every(word => haystack.includes(word)) ||
      haystack.replace(/ /g,'').includes(needle.replace(/ /g,''))
  })
})
const filtered = computed(()=>matching.value.filter(p=>selected.value==='Tất cả'||p.category===selected.value))
const detail = ref<InstanceType<typeof ProjectConfirm>>()
function show(item: Project, trigger: HTMLElement){ detail.value?.show(item,trigger) }
function reset(){selected.value='Tất cả';query.value=''}
watch([selected,query],()=>{
  const url=new URL(location.href)
  if(selected.value==='Tất cả')url.searchParams.delete('loai');else url.searchParams.set('loai',selected.value)
  if(query.value.trim())url.searchParams.set('tim',query.value.trim());else url.searchParams.delete('tim')
  history.replaceState(null,'',url)
})
</script>

<template>
  <section id="work" tabindex="-1" class="work wrap section ux-work" aria-labelledby="work-title">
    <div class="ux-heading"><p class="category">Dự án</p><h2 id="work-title">Những dự án mình đã làm</h2><p>Ảnh giao diện, cách hoạt động và mã nguồn theo từng dự án.</p></div>
    <article class="ux-spotlight">
      <figure><img v-if="spotlight.cover" :src="spotlight.cover" :alt="spotlight.coverAlt || spotlight.title" width="1280" height="800" loading="lazy" decoding="async"/><figcaption>Nhịp Club · Ảnh giao diện</figcaption></figure>
      <div class="ux-spot-copy">
        <p class="category">Dự án nổi bật / Website</p>
        <h3>{{ spotlight.title }}</h3><p>{{ spotlight.summary }}</p>
        <p class="ux-spot-fact">Quét QR · Đặt lớp · Theo dõi buổi PT</p>
        <button class="btn primary" type="button" aria-haspopup="dialog" @click="show(spotlight,$event.currentTarget as HTMLElement)">Xem hồ sơ <Icon name="up-right"/></button>
      </div>
    </article>
    <div class="ux-catalog">
      <div class="ux-catalog-tools">
        <div><h3>Danh mục dự án</h3><p class="ux-result" role="status" aria-live="polite">{{ filtered.length }} / {{ projects.length }} dự án</p></div>
        <label class="ux-search">Tìm dự án<input v-model="query" type="search" placeholder="Ví dụ: React, TrọTDMU"/></label>
      </div>
      <div class="filters ux-filters" role="group" aria-label="Lọc theo loại dự án">
        <button v-for="group in groups" :key="group" :aria-pressed="selected===group" @click="selected=group">{{ group==='Web'?'Website':group }} <small>{{ group==='Tất cả'?matching.length:matching.filter(p=>p.category===group).length }}</small></button>
      </div>
      <div class="ux-project-list"><ProjectCard v-for="(p,i) in filtered" :key="p.slug" :project="p" :reveal-index="i" @detail="show"/></div>
      <div v-if="!filtered.length" class="ux-empty"><h4>Không tìm thấy dự án</h4><p>Thử tên, công nghệ khác hoặc bỏ bộ lọc.</p><button class="btn secondary" @click="reset">Xóa bộ lọc</button></div>
      <a class="ux-inline" :href="profile.repositories">Xem kho mã trên GitHub <Icon name="up-right"/></a>
    </div>
    <ProjectConfirm ref="detail"/>
  </section>
</template>
