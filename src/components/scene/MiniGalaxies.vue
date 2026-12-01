<script setup lang="ts">
const islands = [
  { x:11, y:14, width:65, tilt:-26, tone:'#abbbff', delay:'-1.6s', time:'6.2s' },
  { x:88, y:17, width:61, tilt:24, tone:'#8beedb', delay:'-3.2s', time:'7.4s' },
  { x:8, y:66, width:42, tilt:38, tone:'#f6bd9e', delay:'-1s', time:'8.8s' },
  { x:23, y:83, width:53, tilt:-19, tone:'#a2e9e3', delay:'-5.1s', time:'9.2s' },
  { x:86, y:81, width:58, tilt:-38, tone:'#bac0ff', delay:'-2.7s', time:'7.7s' },
]
const arm = 'M50 35 C57 28 63 34 60 41 C56 51 40 49 35 39 C29 26 42 17 57 19 C72 21 84 32 81 46 C78 60 60 65 46 61'
</script>

<template>
  <div class="galaxy-islands" aria-hidden="true">
    <svg v-for="(g,i) in islands" :key="i" viewBox="0 0 100 70" class="galaxy-island"
      :style="{left:g.x+'%',top:g.y+'%','--island-width':g.width+'px','--island-tilt':g.tilt+'deg','--island-color':g.tone,'--twinkle-delay':g.delay,'--twinkle-time':g.time}">
      <defs>
        <radialGradient :id="'island-core-'+i">
          <stop stop-color="#fff9dc" stop-opacity=".91"/><stop offset=".24" :stop-color="g.tone" stop-opacity=".66"/><stop offset="1" :stop-color="g.tone" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="35" rx="39" ry="25" :fill="'url(#island-core-'+i+')'" opacity=".48"/>
      <g fill="none" stroke-linecap="round">
        <path :d="arm" :stroke="g.tone" stroke-width="5" opacity=".26"/>
        <path :d="arm" :stroke="g.tone" stroke-width="5" opacity=".26" transform="rotate(180 50 35)"/>
        <path :d="arm" stroke="#e2f5ff" stroke-width="1.3" stroke-dasharray=".45 2.6" opacity=".88"/>
        <path :d="arm" stroke="#e2f5ff" stroke-width="1.3" stroke-dasharray=".45 2.6" opacity=".88" transform="rotate(180 50 35)"/>
      </g>
      <circle cx="50" cy="35" r="14" :fill="'url(#island-core-'+i+')'"/>
      <circle cx="50" cy="35" r="2.8" fill="#fff6d2"/>
      <path d="M50 26v18m-11-9h22" stroke="#fff3d1" stroke-width=".7" opacity=".58"/>
    </svg>
  </div>
</template>

<style scoped>
.galaxy-islands{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.galaxy-island{position:absolute;width:var(--island-width);height:auto;transform:translate(-50%,-50%) rotate(var(--island-tilt));color:var(--island-color);filter:drop-shadow(0 0 7px currentColor);opacity:.77}
:root[data-paused="false"] .galaxy-island{animation:island-twinkle var(--twinkle-time) var(--twinkle-delay) ease-in-out infinite alternate}
.galaxy-panel.is-offscreen .galaxy-island{animation-play-state:paused}
@keyframes island-twinkle{from{opacity:.53}to{opacity:.98}}
@media(max-width:759px){.galaxy-island{width:calc(var(--island-width)*.69)}}
</style>
