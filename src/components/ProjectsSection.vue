<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { projects, type Project } from '../data/projects'
import { profile } from '../data/profile'
import Icon from './Icon.vue'
import ProjectCard from './ProjectCard.vue'
import ProjectConfirm from './ProjectConfirm.vue'

defineProps<{ catalog: boolean }>()
const highlights = ['fantasy', 'nhip-club', 'tro-tdmu']
const displayOrder = [...highlights.slice(0, 2), 'music-app', 'quiz', 'tro-tdmu', 'xem-phim-ai-moi-ngay']
const bySlug = new Map(projects.map(item => [item.slug, item]))
function select(slugs: string[]) {
  return slugs.map(slug => bySlug.get(slug)).filter((p): p is Project => Boolean(p))
}
const featured = select(highlights)
const ordered = [...select(displayOrder), ...projects.filter(p => !displayOrder.includes(p.slug))]
const groups = ['Tất cả', ...new Set(ordered.map(p => p.category))]
const params = new URLSearchParams(location.search)
const initial = params.get('loai') || ''
const selected = ref(groups.includes(initial) ? initial : 'Tất cả')
const query = ref(params.get('tim') || '')
const list = ref(false)
const search = ref<HTMLInputElement>()
const detail = ref<InstanceType<typeof ProjectConfirm>>()
try { list.value = localStorage.getItem('projects-layout') === 'list' } catch {}
function layout(isList: boolean) {
  list.value = isList
  try { localStorage.setItem('projects-layout', isList ? 'list' : 'grid') } catch {}
}
function normalize(s: string) {
  return s.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim()
}
const index = ordered.map(p => ({
  p,
  text: normalize([p.title,p.slug,p.summary,p.category === 'Web' ? 'Website' : p.category,...p.stack].join(' ')),
}))
const matching = computed(() => {
  const str = normalize(query.value)
  const terms = str.split(' ')
  return index.filter(({text}) => !str || terms.every(term => text.includes(term))
    || text.replaceAll(' ', '').includes(str.replaceAll(' ', ''))).map(({p}) => p)
})
function inGroup(group: string) {
  return group === 'Tất cả' ? matching.value : matching.value.filter(p => p.category === group)
}
const filtered = computed(() => inGroup(selected.value))
function show(item: Project, trigger: HTMLElement) { detail.value?.show(item, trigger) }
function clearSearch() { query.value = ''; search.value?.focus() }
function reset() { selected.value = 'Tất cả'; clearSearch() }
watch([selected, query], () => {
  const url = new URL(location.href)
  if (selected.value === 'Tất cả') url.searchParams.delete('loai')
  else url.searchParams.set('loai', selected.value)
  if (query.value.trim()) url.searchParams.set('tim', query.value.trim())
  else url.searchParams.delete('tim')
  history.replaceState(history.state, '', url)
})
</script>

<template>
  <section :id="catalog ? 'work' : 'featured'" tabindex="-1" class="shelf wrap" aria-labelledby="work-title">
    <div class="heading">
      <component :is="catalog ? 'h1' : 'h2'" id="work-title">{{ catalog ? 'Tất cả dự án' : 'Dự án nổi bật' }}</component>
      <div v-if="catalog" class="tools">
        <label class="finder">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>
          <input ref="search" v-model="query" type="search" placeholder="Tên dự án hoặc công nghệ" aria-label="Tìm dự án" @keydown.esc="clearSearch"/>
          <button v-if="query" type="button" aria-label="Xóa tìm kiếm" @click.prevent="clearSearch"><Icon name="close"/></button>
        </label>
        <div class="layout" role="group" aria-label="Kiểu hiển thị">
          <button type="button" title="Dạng lưới" aria-label="Dạng lưới" :aria-pressed="!list" @click="layout(false)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect v-for="n in 4" :key="n" :x="n%2 ? 3 : 14" :y="n<3 ? 3 : 14" width="7" height="7" rx="1.2"/></svg>
          </button>
          <button type="button" title="Dạng danh sách" aria-label="Dạng danh sách" :aria-pressed="list" @click="layout(true)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h13M8 12h13M8 19h13M3 5h.7M3 12h.7M3 19h.7"/></svg>
          </button>
        </div>
      </div>
      <a v-else class="all-link" href="#work"><Icon name="layers"/> Xem tất cả {{ projects.length }} dự án</a>
    </div>

    <div v-if="catalog" class="toolbar">
      <div class="switches" role="group" aria-label="Lọc theo loại dự án">
        <button v-for="group in groups" :key="group" type="button"
          :aria-pressed="selected === group" @click="selected = group">
          {{ group === 'Web' ? 'Website' : group }} <span>{{ inGroup(group).length }}</span>
        </button>
      </div>
      <p role="status" aria-live="polite">{{ filtered.length }} / {{ projects.length }} dự án</p>
    </div>

    <div class="collection" :class="{ rows: catalog && list }">
      <ProjectCard v-for="p in (catalog ? filtered : featured)" :key="p.slug" :project="p"
        :compact="catalog && list" @detail="show"/>
    </div>
    <div v-if="catalog && !filtered.length" class="no-results">
      <Icon name="layers"/>
      <h2>Không tìm thấy dự án</h2>
      <p>Bạn thử tên công nghệ khác hoặc bỏ bộ lọc nhé.</p>
      <button class="btn primary" type="button" @click="reset">Xóa bộ lọc</button>
    </div>
    <div v-if="catalog" class="repo">
      <a :href="profile.repositories" target="_blank" rel="noopener"><Icon name="github"/> Xem thêm trên GitHub</a>
    </div>
    <ProjectConfirm ref="detail"/>
  </section>
</template>

<style scoped>
.shelf {
  --tile: color-mix(in srgb, var(--paper) 25%, white);
  --fill: #1c493a;
  --on-fill: #f7fcf6;
  --soft: color-mix(in srgb,var(--accent) 8%,var(--tile));
  padding-block:clamp(2rem,4.4vw,3.75rem) clamp(3rem,5vw,5rem);
}
[data-theme=dark] .shelf {
  --tile:#1c342b; --soft:#28493d; --fill:#c7e6ae; --on-fill:#153327;
}
#featured { border-top:1px solid var(--line) }
#work.shelf { min-height:calc(100svh - var(--header)); padding-top:clamp(1.8rem,4vw,3.4rem) }
.heading,.tools,.toolbar,.switches,.layout,.finder,.all-link,.repo a {
  display:flex; align-items:center;
}
.heading,.toolbar { justify-content:space-between; gap:1rem; flex-wrap:wrap }
.heading { margin-bottom:clamp(1.25rem,2vw,1.9rem) }
.heading :is(h1,h2) { font:780 clamp(2rem,4.15vw,3.5rem)/1.15 var(--sans); letter-spacing:-.055em; text-wrap:balance }
.heading h2 { font-size:clamp(1.95rem,3.6vw,3rem) }
.all-link,.repo a { gap:.5rem; min-height:44px; color:var(--accent); font-weight:700; font-size:.98rem }
.all-link:hover,.repo a:hover { text-decoration:underline; text-underline-offset:.26rem }
.tools { gap:.7rem; flex-wrap:nowrap; min-width:0 }
.tools svg { width:1.2rem; height:1.2rem; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; flex:none }
.tools button { width:42px; min-height:42px; display:grid; place-items:center; border-radius:.5rem; color:var(--muted) }
.layout,.finder { border:1px solid var(--line); background:var(--tile); border-radius:.82rem; color:var(--muted); padding:3px }
.layout button[aria-pressed=true] { background:var(--soft); color:var(--accent) }
.finder { gap:.65rem; padding-inline:.95rem .15rem; width:min(32vw,20rem); min-width:0 }
.finder:focus-within { border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 13%,transparent) }
.finder input { min-width:0; flex:1; color:var(--ink); font:500 1rem/1.4 var(--sans); height:42px; outline:none }
.finder input::placeholder { color:var(--muted); font-size:.94rem; opacity:.9 }
.finder input::-webkit-search-cancel-button { display:none }
.toolbar { margin-bottom:1.55rem; gap:.6rem 1rem }
.switches { gap:.42rem; flex-wrap:wrap }
.switches button { display:flex; align-items:center; gap:.47rem; border-radius:.68rem; min-height:43px; padding:.35rem .92rem; color:var(--muted); font-size:.97rem; font-weight:660 }
.switches span { font-size:.81rem; font-variant-numeric:tabular-nums; min-width:1.48rem; border-radius:.4rem; line-height:1.42rem; background:color-mix(in srgb,var(--accent) 10%,transparent) }
.switches button[aria-pressed=true] { background:var(--fill); color:var(--on-fill) }
.switches button[aria-pressed=true] span { background:color-mix(in srgb,var(--on-fill) 16%,transparent) }
.tools button:hover,.switches button[aria-pressed=false]:hover { background:var(--panel); color:var(--ink) }
.toolbar p { font-size:.92rem; color:var(--muted); font-variant-numeric:tabular-nums }
.collection { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:clamp(1rem,1.8vw,1.55rem) }
.collection.rows { grid-template-columns:1fr; gap:.9rem }
.repo { display:flex; justify-content:center; margin-top:2.1rem }
.no-results { text-align:center; padding:3.8rem 1rem; border-block:1px solid var(--line) }
.no-results>.icon { margin:0 auto .75rem; width:2rem; height:2rem; color:var(--accent) }
.no-results h2 { font-size:1.55rem; font-weight:750; letter-spacing:-.04em }
.no-results p { margin:.3rem 0 1.1rem; color:var(--muted) }
@media(max-width:1000px) {
  .collection { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .toolbar p { font-size:.86rem }
  .switches button { padding-inline:.7rem }
}
@media(max-width:840px) {
  .tools { width:100% }
  .finder { flex:1 }
  .switches { gap:.2rem }
  .switches button { padding-inline:.52rem; font-size:.92rem }
}
@media(max-width:650px) {
  .collection { grid-template-columns:1fr; gap:1.4rem }
  .heading { margin-bottom:1.1rem; gap:.4rem }
  #work .heading { gap:1.2rem }
  .toolbar { gap:.45rem; margin-bottom:1.05rem }
  .tools { gap:.45rem }
  .tools button { width:39px }
  .finder { padding-inline-start:.65rem; gap:.4rem }
  .finder input::placeholder { font-size:.875rem }
  .switches { width:100%; gap:.28rem }
  .switches button { padding-inline:.6rem; font-size:.9rem; min-height:40px; gap:.28rem; border:1px solid var(--line) }
  .switches span { min-width:1.24rem; font-size:.76rem }
}
</style>
