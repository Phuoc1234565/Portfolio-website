<script setup lang="ts">
import { computed, ref } from 'vue'
import { projects, type Project } from '../data/projects'
import { profile } from '../data/profile'
import ProjectCard from './ProjectCard.vue'
import ProjectConfirm from './ProjectConfirm.vue'
import FantasyMap from './FantasyMap.vue'
import '../styles/projects.css'

const groups = ['Tất cả', ...new Set(projects.map(p => p.category))]
const selected = ref('Tất cả'), query = ref('')
const normalized = (s:string) => s.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').trim()
const matching = computed(()=>projects.filter(p=>normalized([p.title,...p.stack].join(' ')).includes(normalized(query.value))))
const filtered = computed(()=>matching.value.filter(p=>selected.value==='Tất cả'||p.category===selected.value))
const detail = ref<InstanceType<typeof ProjectConfirm>>()
const game = projects.find(p=>p.featured)!
function show(item:Project, trigger:HTMLElement){ detail.value?.show(item,trigger) }
function reset(){selected.value='Tất cả';query.value=''}
</script>
<template>
  <section id="work" tabindex="-1" class="work wrap section" aria-labelledby="game-title">
    <article class="game-spot" v-reveal>
      <div><p class="category">Dự án nổi bật</p><h2 id="game-title">Game2D <em>Fantasy</em></h2>
        <p>{{ game.summary }}</p><div class="tags"><span v-for="tag in game.stack" :key="tag">{{tag}}</span></div>
        <div class="flex flex-wrap gap-3"><button class="btn primary" aria-haspopup="dialog" @click="show(game,$event.currentTarget as HTMLElement)">Xem chi tiết</button><a class="btn secondary" :href="game.repoUrl">Xem mã nguồn</a></div>
      <div class="spot-notes"><div><strong>Boss 3 pha</strong><span>Chuyển pha ở 66% và 33% máu</span></div><div><strong>Vòng chơi tự xây</strong><span>Java · SurfaceView · Canvas</span></div></div>
      </div><FantasyMap/>
    </article>
    <div class="catalog-head"><div class="catalog-copy" v-reveal><p class="category">Danh mục</p><h2 class="display">Tất cả <em>dự án.</em></h2><p>{{ projects.length }} dự án web, ứng dụng Android, game và thử nghiệm kỹ thuật.</p></div>
      <label class="search-label">Tìm dự án<input v-model="query" type="search" placeholder="Tên hoặc công nghệ"/></label>
    </div>
    <div class="filters" role="group" aria-label="Lọc theo loại dự án"><button v-for="group in groups" :key="group" :aria-pressed="selected===group" @click="selected=group">{{group==='Web'?'Website':group}} <small>{{group==='Tất cả'?matching.length:matching.filter(p=>p.category===group).length}}</small></button></div>
    <p class="catalog-result" role="status"><span :key="filtered.length">{{ filtered.length }} / {{ projects.length }} dự án</span></p>
    <TransitionGroup name="catalog" tag="div" class="projects-grid grid md:grid-cols-2" :class="{single:filtered.length===1}"><ProjectCard v-for="(item, index) in filtered" :key="item.slug" :project="item" :reveal-index="index" @detail="show"/></TransitionGroup>
    <div v-if="!filtered.length" class="empty"><p>Không tìm thấy dự án phù hợp.</p><button class="text-button" @click="reset">Xóa bộ lọc</button></div>
    <a class="more-link" :href="profile.repositories">Xem thêm trên GitHub</a><ProjectConfirm ref="detail"/>
  </section>
</template>
