<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Project } from '../data/projects'
import Icon from './Icon.vue'

const props = defineProps<{ project: Project; compact: boolean }>()
const emit = defineEmits<{ detail: [project: Project, trigger: HTMLElement] }>()
const showAllTech = ref(false)
const shortCopy: Record<string,string> = {
  fantasy: 'Game nhập vai Android với hai lớp nhân vật, bản đồ khám phá và boss ba giai đoạn.',
  'nhip-club': 'Quản lý phòng tập từ quét mã QR, đặt lớp Yoga đến đối soát buổi tập cá nhân.',
  'tro-tdmu': 'Tìm phòng gần Đại học Thủ Dầu Một, so sánh giá thuê và chia chi phí ở ghép.',
  'xem-phim-ai-moi-ngay': 'Xem phim AI có phụ đề Việt, theo dõi lịch chiếu và xem tiếp từ đoạn đã lưu.',
  'music-app': 'Nghe nhạc Việt, quản lý thư viện cá nhân và hát theo lời đồng bộ với bản nhạc.',
}
const caption = computed(() => shortCopy[props.project.slug] ?? props.project.summary)
const mobile = computed(() => props.project.category === 'Android' || props.project.slug === 'fruit')
const screens = computed(() => props.project.gallery?.slice(0,3) ?? [])
function open(event: MouseEvent) { emit('detail', props.project, event.currentTarget as HTMLElement) }
</script>

<template>
  <article class="entry" :class="{compact}" :data-project="project.slug">
    <div class="art" :class="{ mobile, series:mobile && screens.length > 1 }">
      <template v-if="mobile && screens.length">
        <img v-for="(shot,index) in screens" :key="shot.src" :src="shot.src"
          :alt="index === 0 ? project.coverAlt || project.title : ''" loading="lazy" decoding="async"/>
      </template>
      <img v-else-if="project.cover" :src="project.cover" :alt="project.coverAlt ?? project.title"
        width="1280" height="800" loading="lazy" decoding="async"/>
      <Icon v-else name="code"/>
    </div>
    <div class="body">
      <div class="label">
        <svg v-if="project.category === 'Game'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <path d="M8 5h8c3 0 4 2 4.7 5l1.1 6a2.7 2.7 0 0 1-4.5 2.5L14 15h-4l-3.3 3.5A2.7 2.7 0 0 1 2.2 16l1.1-6C4 7 5 5 8 5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.2-2h.1"/>
        </svg>
        <Icon v-else :name="project.category === 'Android' ? 'device' : project.category === 'Web' ? 'code' : 'database'"/>
        {{ project.category === 'Web' ? 'Website' : project.category }}
      </div>
      <h3>{{ project.title }}</h3>
      <p>{{ caption }}</p>
      <ul aria-label="Công nghệ chính">
        <li v-for="tag in (showAllTech ? project.stack : project.stack.slice(0,3))" :key="tag">{{ tag }}</li>
        <li v-if="project.stack.length > 3" class="expand">
          <button type="button" :aria-expanded="showAllTech" :aria-label="(showAllTech ? 'Thu gọn công nghệ ' : 'Xem thêm công nghệ ') + project.title"
            @click="showAllTech = !showAllTech">{{ showAllTech ? 'Thu gọn' : '+' + (project.stack.length - 3) }}</button>
        </li>
      </ul>
      <div class="actions">
        <button class="more" type="button" aria-haspopup="dialog" :aria-label="'Xem chi tiết ' + project.title" @click="open">Xem chi tiết</button>
        <a v-if="project.demoUrl" :href="project.demoUrl" :aria-label="'Mở demo ' + project.title" target="_blank" rel="noopener">
          <Icon name="play"/> Demo
        </a>
        <a v-if="project.repoUrl" :href="project.repoUrl" :aria-label="'GitHub ' + project.title" target="_blank" rel="noopener">
          <Icon name="github"/> GitHub
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.entry {
  isolation:isolate; position:relative; min-width:0; display:flex; flex-direction:column;
  border:1px solid var(--line); border-radius:1.18rem; background:var(--tile); color:var(--ink);
  box-shadow:0 3px 6px #133b2805; transition:box-shadow .25s,border-color .25s;
}
.art {
  position:relative; display:grid; place-items:center; overflow:hidden;
  aspect-ratio:16/9; border-radius:1.11rem 1.11rem 0 0;
  background:var(--art, #dfe7e2); border-bottom:1px solid var(--line);
}
.art>img { display:block; height:100%; width:100%; min-height:0; object-fit:cover; object-position:50% 0 }
.mobile {
  background-image:radial-gradient(#ffffff70 1px,transparent 1.2px);
  background-size:15px 15px;
}
.mobile img {
  position:absolute; width:auto; height:114%; max-width:60%; top:10%;
  object-fit:contain; border:3px solid #20232b; border-radius:12%/6%;
  box-shadow:0 12px 26px #142e2633; background:#20232b;
}
.mobile.series img { height:100%; top:8% }
.mobile.series img:first-child { z-index:1 }
.mobile.series img:nth-child(2) { left:7%; transform:rotate(-9deg); top:18%; height:92% }
.mobile.series img:nth-child(3) { right:7%; transform:rotate(9deg); top:18%; height:92% }
[data-project=plate] .series img:first-child { left:22%; transform:rotate(-5deg) }
[data-project=plate] .series img:nth-child(2) { right:22%; left:auto; transform:rotate(6deg); top:12% }
[data-project=music-app] { --art:#ebd1ae }
[data-project=check-in] { --art:#d4ccf1 }
[data-project=plate],[data-project=weather] { --art:#c2d9ec }
[data-project=gallery] { --art:#ddd9e9 }
[data-project=fruit] { --art:#f5cba9 }
[data-project=battery] { --art:#bae1d0 }
.body { flex:1; min-width:0; display:flex; flex-direction:column; padding:1.25rem 1.32rem .7rem }
.label { display:flex; align-items:center; gap:.41rem; font-size:.85rem; line-height:1.4; font-weight:690; color:var(--accent) }
.label>svg,.actions .icon { width:1.08rem; height:1.08rem }
h3 { font:765 clamp(1.38rem,2vw,1.65rem)/1.22 var(--sans); letter-spacing:-.045em; margin:.36rem 0 .53rem; overflow-wrap:anywhere }
.body p { color:var(--muted); margin:0 0 1rem; font:440 1rem/1.52 var(--sans) }
ul { display:flex; flex-wrap:wrap; gap:.32rem; margin:auto 0 1.05rem; padding:0; list-style:none }
li { background:var(--soft); font-size:.82rem; line-height:1.45; font-weight:570; padding:.22rem .56rem; border-radius:.42rem }
.expand { padding:0; background:none }
.expand button { position:relative; z-index:1; padding:.22rem .6rem; border-radius:.42rem; background:var(--soft); color:var(--accent); font-weight:750 }
.expand button:hover { background:var(--fill); color:var(--on-fill) }
.actions { border-top:1px solid var(--line); padding-top:.48rem; display:flex; flex-wrap:wrap; align-items:center; gap:0 .95rem }
.actions > * { display:inline-flex; align-items:center; gap:.35rem; min-height:44px; font-weight:650; font-size:.91rem }
.actions a { position:relative; z-index:1; color:var(--muted) }
.actions a:hover { color:var(--accent); text-decoration:underline; text-underline-offset:.24em }
.actions .more { font-weight:760; color:var(--accent); margin-right:auto }
.more::after { content:''; position:absolute; inset:0; border-radius:1.15rem }
.entry:has(.more:focus-visible) { outline:2px solid var(--accent); outline-offset:3px }
@media(hover:hover) {
  .entry:hover { box-shadow:0 12px 27px #102f2313; border-color:var(--edge) }
  .entry:has(.more:hover) h3 { color:var(--accent) }
  [data-paused=false] .art>img { transition:scale .38s ease }
  [data-paused=false] .entry:has(.more:hover) .art>img { scale:1.04 }
}
@media(min-width:681px) {
  .compact { display:grid; grid-template-columns:minmax(12rem,25%) 1fr; align-items:center; padding:1rem 1.3rem 1rem 1rem; gap:1.6rem }
  .compact .art { border:0; border-radius:.8rem; aspect-ratio:1.62 }
  .compact .body { display:grid; align-items:center; grid-template-columns:1fr auto; padding:0; gap:.3rem 1rem }
  .compact .label,.compact p,.compact h3,.compact ul { grid-column:1; margin:0 }
  .compact ul { margin-top:.45rem }
  .compact .actions { grid-column:2; grid-row:1/5; border:none; padding:0; flex-direction:column; align-items:start }
}
@media(max-width:680px) {
  .body { padding:1rem 1.1rem .6rem }
  .actions { gap:0 .75rem }
  .compact { display:grid; grid-template-columns:29% minmax(0,1fr); align-items:center; padding:.7rem; gap:.8rem }
  .compact .art { border:0; border-radius:.64rem; aspect-ratio:1.1 }
  .compact .art:not(.mobile) img { object-position:center }
  .compact .body { padding:0 }
  .compact .body :is(p,ul), .compact .series img:not(:first-child) { display:none }
  .compact .series img:first-child { left:auto; transform:none; height:110% }
  .compact h3 { font-size:1.12rem; margin:.25rem 0 0 }
  .compact .actions { border:0; padding:0; gap:0 .6rem }
  .compact .actions a { font-size:0; gap:0; width:30px; justify-content:center }
  .compact .actions .more { font-size:.86rem }
}
@media(max-width:360px) {
  .actions { gap:0 .56rem }
  .actions>* { font-size:.85rem }
}
</style>
