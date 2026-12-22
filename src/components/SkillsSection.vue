<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import Icon from './Icon.vue'
import { skills } from '../data/skills'
import { projects } from '../data/projects'
import { projectHref } from '../data/projectRoutes'

type Tool = (typeof skills)[number]['items'][number]
const all = skills.flatMap(s => s.items)
const selected = ref('Tất cả')
const group = computed(() => skills.find(g => g.title === selected.value))
const visible = computed(() => group.value?.items ?? all)
const focus = ref<Tool>()
const dialog = ref<HTMLDialogElement>()
const examples = computed(() => (focus.value?.examples ?? []).flatMap(slug => {
  if (slug === 'portfolio') return [{title:'Portfolio này',url:'/#about',src:'/rex.png'}]
  const project = projects.find(p => p.slug === slug)
  return project ? [{title:project.title,url:projectHref(slug),src:project.cover ?? ''}] : []
}))
async function inspect(item: Tool) {
  focus.value = item
  await nextTick()
  dialog.value?.showModal()
}
function close() { dialog.value?.close() }
</script>
<template>
  <section id="stack" aria-labelledby="skills-title" tabindex="-1" class="toolbox wrap">
    <div class="title-row">
      <h1 id="skills-title">Kỹ năng &amp; công cụ</h1>
      <details id="journey">
        <summary>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9ZM6 11v5q6 5 12 0v-5m4-2v7"/></svg>
          Hành trình học tập
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </summary>
        <ol>
          <li><strong>Nền tảng</strong>Học lập trình và cơ sở dữ liệu tại Đại học Thủ Dầu Một.</li>
          <li><strong>Android và game</strong>Phát triển ứng dụng di động, thử nghiệm cơ chế chiến đấu trong game 2D.</li>
          <li><strong>Ứng dụng web</strong>Xây website có đăng nhập, phân quyền và kiểm thử luồng người dùng.</li>
        </ol>
      </details>
    </div>
    <div class="browser">
      <div class="groups" role="group" aria-label="Nhóm kỹ năng">
        <button type="button" :aria-pressed="!group" @click="selected = 'Tất cả'">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect v-for="n in 4" :key="n" :x="n%2 ? 3 : 14" :y="n<3 ? 3 : 14" width="7" height="7" rx="1.2"/></svg>
          Tất cả <small>{{ all.length }}</small>
        </button>
        <button v-for="item in skills" :key="item.title" type="button"
          :aria-pressed="selected === item.title" @click="selected = item.title">
          <Icon :name="item.symbol"/> {{ item.title }} <small>{{ item.items.length }}</small>
        </button>
      </div>
      <div class="results">
        <p class="sr-only" role="status">{{ selected }} · {{ visible.length }} kỹ năng</p>
        <label class="mobile-filter">
          <span>Nhóm kỹ năng</span>
          <select v-model="selected">
            <option value="Tất cả">Tất cả ({{ all.length }})</option>
            <option v-for="g in skills" :key="g.title" :value="g.title">{{ g.title }} ({{g.items.length}})</option>
          </select>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </label>
        <ul :class="{expanded:group}">
          <li v-for="item in visible" :key="item.name">
            <button class="tile" type="button" aria-haspopup="dialog" @click="inspect(item)">
              <img :src="item.icon" width="38" height="38" alt=""/>
              <span class="tool-label"><strong>{{ item.name }}</strong>
                <span v-if="group">{{ item.use }}</span>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
    <dialog ref="dialog" aria-labelledby="tool-title" @click.self="close">
      <div v-if="focus" class="info">
        <header>
          <img :src="focus.icon" width="44" height="44" alt=""/>
          <h2 id="tool-title">{{ focus.name }}</h2>
          <button type="button" aria-label="Đóng" autofocus @click="close"><Icon name="close"/></button>
        </header>
        <p>{{ focus.use }}</p>
        <h3>Dự án liên quan</h3>
        <a v-for="item in examples" :key="item.url" :href="item.url" @click="close">
          <img :src="item.src" :class="{mascot:item.url.includes('#about')}" alt="" width="56" height="36"/>
          {{ item.title }}
        </a>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.toolbox {
  --sheet:#fffefa; --selected:#204638; --on-selected:#f7fcf6; --lift:#e3eadd;
  padding-block:clamp(1.9rem,4vw,3.4rem) clamp(3rem,6vw,6rem);
  min-height:calc(100svh - var(--header) - 5rem);
}
[data-theme=dark] .toolbox { --sheet:#203a30; --selected:#c7e6ae; --on-selected:#153327; --lift:#0f231b }
.title-row { position:relative; margin-bottom:clamp(1.6rem,3vw,2.7rem) }
h1 { font:780 clamp(2rem,4.15vw,3.5rem)/1.15 var(--sans); letter-spacing:-.055em; text-wrap:balance }
svg:not(.icon) { width:1.28rem; height:1.28rem; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; flex:none }
summary { position:absolute; top:.4rem; right:0; display:flex; align-items:center; gap:.65rem; background:var(--sheet); border:1px solid var(--edge); border-radius:.8rem; min-height:46px; padding:.55rem 1rem; color:var(--ink); font-weight:660; font-size:.94rem }
summary::-webkit-details-marker { display:none }
summary svg:last-child { width:1rem }
details[open] summary svg:last-child { transform:rotate(180deg) }
summary:hover,details[open] summary { background:var(--panel); border-color:var(--accent) }
ol { max-width:none; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1.7rem; margin:2rem 0 0; padding:1.6rem; background:var(--panel); border-radius:1rem; list-style:none; color:var(--muted) }
ol li { padding-left:1.15rem; border-left:3px solid var(--accent) }
ol strong { display:block; font-size:1.12rem; font-weight:740; color:var(--ink); margin-bottom:.3rem }
.browser { display:grid; grid-template-columns:15.5rem minmax(0,1fr); gap:clamp(1.3rem,3vw,3rem); align-items:start }
.groups { display:grid; gap:.38rem }
.groups button { display:flex; align-items:center; gap:.78rem; font-weight:610; line-height:1.35; color:var(--muted); min-height:3.38rem; padding:.72rem .98rem; text-align:left; border-radius:.86rem; font-size:.985rem }
.groups button small { margin-left:auto; font-size:.86rem; font-variant-numeric:tabular-nums }
.groups button:hover { background:var(--panel); color:var(--ink) }
.groups button[aria-pressed=true] { background:var(--selected); color:var(--on-selected) }
.results { min-width:0 }
.mobile-filter { display:none }
ul { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:.85rem; padding:0; margin:0; list-style:none }
li { min-width:0 }
.tile {
  width:100%; height:100%; min-height:7rem; border-radius:1rem; padding:.85rem .22rem .74rem; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:.75rem;
  color:var(--ink); background:var(--sheet); border:1px solid var(--line); box-shadow:0 3px 0 var(--lift);
}
.tile img, header img { width:2.45rem; height:2.45rem; object-fit:contain; flex:none }
.tool-label { display:grid; min-width:0; gap:.18rem }
.tool-label strong { font:650 .9rem/1.28 var(--sans); letter-spacing:-.027em; overflow-wrap:anywhere }
.tool-label span { color:var(--muted); font-size:1rem; line-height:1.52 }
[data-theme=dark] .tile img, [data-theme=dark] header img { background:#f8faf3; border-radius:.58rem; padding:.24rem; width:2.7rem; height:2.7rem }
[data-paused=false] .tile { transition:border-color .18s,transform .18s,box-shadow .18s }
[data-paused=false] .tile img { transition:transform .24s ease }
@media(hover:hover){
  .tile:hover { transform:translateY(-3px); border-color:var(--accent); box-shadow:0 5px 0 var(--lift),0 10px 18px #1d48380d }
  .tile:hover img { transform:scale(1.1) }
}
.tile:active { box-shadow:none; transform:translateY(1px) }
ul.expanded { grid-template-columns:repeat(2,minmax(0,1fr)); gap:1rem }
.expanded .tile { flex-direction:row; text-align:left; justify-content:start; align-items:flex-start; padding:1.3rem; gap:1rem }
.expanded .tool-label strong { font-size:1.12rem }
dialog { position:fixed; margin:auto; border:1px solid var(--line); background:var(--sheet); color:var(--ink); width:min(28rem,calc(100% - 2rem)); max-height:85dvh; border-radius:1.3rem; padding:0 }
dialog::backdrop { background:#081d17a1; backdrop-filter:blur(4px) }
.info { padding:clamp(1.2rem,3vw,2rem) }
header { display:flex; align-items:center; gap:.8rem }
header button { margin-left:auto; display:grid; place-items:center; width:44px; height:44px; flex:none; border-radius:.7rem; background:var(--panel) }
h2 { font:760 1.55rem/1.2 var(--sans); letter-spacing:-.04em; overflow-wrap:anywhere }
.info p { margin:1.25rem 0; color:var(--muted) }
.info h3 { font-size:1rem; font-weight:720; margin-bottom:.4rem }
.info a { display:flex; align-items:center; gap:.9rem; color:var(--accent); font-weight:660; padding:.68rem 0; border-top:1px solid var(--line) }
.info a:hover { text-decoration:underline }
.info a img { width:3.5rem; height:2.3rem; object-fit:cover; object-position:top; border-radius:.38rem }
.info a img.mascot { object-fit:contain }
@media(max-width:1190px) {
  ul { grid-template-columns:repeat(6,minmax(0,1fr)); gap:.74rem }
  .browser { grid-template-columns:14rem minmax(0,1fr) }
  .groups button { font-size:.94rem; gap:.6rem; padding:.65rem .8rem }
}
@media(max-width:1020px) {
  ul { grid-template-columns:repeat(5,minmax(0,1fr)) }
  ul.expanded { grid-template-columns:1fr }
  .expanded .tile { min-height:0 }
}
@media(max-width:900px) {
  .browser { grid-template-columns:1fr; gap:0 }
  .groups { display:none }
  .mobile-filter { position:relative; display:flex; align-items:center; justify-content:space-between; gap:.7rem; margin-bottom:1.2rem; font-weight:650 }
  select { appearance:none; background:var(--sheet); border:1px solid var(--line); padding:.65rem 2.3rem .65rem .8rem; border-radius:.72rem; min-height:46px; font-size:1rem; width:fit-content; max-width:100%; color:var(--ink) }
  .mobile-filter svg { position:absolute; right:.72rem; pointer-events:none }
  summary { top:0 }
  ol { grid-template-columns:1fr; gap:1rem }
}
@media(max-width:680px) {
  summary { position:static; margin-top:1.1rem }
  ol { margin-top:1rem; padding:1rem }
  ul { grid-template-columns:repeat(4,minmax(0,1fr)) }
  .expanded .tile { padding:1rem }
}
@media(max-width:530px) {
  ul { grid-template-columns:repeat(3,minmax(0,1fr)); gap:.68rem }
  .mobile-filter span { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%) }
  select { width:100% }
  .tool-label strong { font-size:.85rem }
  .tile { min-height:6.4rem }
  .tile img { width:2.15rem; height:2.15rem }
}
@media(max-width:360px) { ul:not(.expanded) { grid-template-columns:repeat(2,minmax(0,1fr)) } }
</style>
