<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const sky = ref<SVGSVGElement>()
const centerX = 300, centerY = 250
const planets = [
  { id:'aqua', rx:189, ry:142, tilt:-22, start:202, seconds:10, size:10, light:'#cefff4', mid:'#52cbb8', dark:'#16435b', trail:'#83f2d6' },
  { id:'amber', rx:207, ry:151, tilt:26, start:305, seconds:13, size:19, light:'#fff1b5', mid:'#d58d63', dark:'#563453', trail:'#ffd18a', rings:true },
  { id:'orchid', rx:222, ry:157, tilt:-18, start:108, seconds:15, size:14.5, light:'#e7e0ff', mid:'#a490ee', dark:'#3a316a', trail:'#b8a7ff' },
  { id:'ice', rx:235, ry:172, tilt:16, start:150, seconds:18, size:12.5, light:'#e8faff', mid:'#69a5e7', dark:'#203760', trail:'#9bd4ff' },
  { id:'coral', rx:249, ry:177, tilt:-13, start:353, seconds:21, size:9.5, light:'#ffdfbd', mid:'#e68783', dark:'#69354c', trail:'#ffc593' },
  { id:'moon', rx:260, ry:191, tilt:9, start:245, seconds:25, size:6.5, light:'#fff9d8', mid:'#e9d9a1', dark:'#66566f', trail:'#fff0ac' },
]
function position(p: typeof planets[number], angle: number) {
  const a = angle * Math.PI / 180, t = p.tilt * Math.PI / 180
  const x = p.rx * Math.cos(a), y = p.ry * Math.sin(a)
  return [centerX + x * Math.cos(t) - y * Math.sin(t), centerY + x * Math.sin(t) + y * Math.cos(t)]
}
const bands = [
  'M-23 -11 Q-11 -12 1 -7 T24 -7',
  'M-23 -4 Q-7 -6 5 -2 T24 -1',
  'M-23 1 Q-9 0 3 4 T24 6',
  'M-23 7 Q-6 7 6 11 T24 13',
  'M-23 12 Q-7 12 5 15 T24 17',
]
const craters = [[-8,-8,3.2],[5,-7,1.6],[9,1,4],[-6,7,2.5],[3,11,1.6],[-12,1,1.7]]
const tracks = planets.map(p => ({
  ...p,
  path: Array.from({ length: 97 }, (_, n) => {
    const [x,y] = position(p, p.start + n * 3.75)
    return (n === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2)
  }).join(' ') + ' Z',
}))
let viewport: IntersectionObserver | undefined, motion: MutationObserver | undefined
let visible = true
function sync() {
  const el = sky.value
  if (!el) return
  if (visible && !document.hidden && document.documentElement.dataset.paused === 'false') el.unpauseAnimations()
  else el.pauseAnimations()
}
onMounted(() => {
  const el = sky.value
  if (!el) return
  if ('IntersectionObserver' in window) {
    viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    viewport.observe(el)
  }
  motion = new MutationObserver(sync)
  motion.observe(document.documentElement,{ attributes:true, attributeFilter:['data-paused'] })
  document.addEventListener('visibilitychange', sync)
  sync()
})
onUnmounted(() => {viewport?.disconnect(); motion?.disconnect(); document.removeEventListener('visibilitychange',sync)})
</script>

<template>
  <svg ref="sky" class="portrait-planetarium" viewBox="0 0 600 500" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient v-for="p in tracks" :id="'planet-fill-'+p.id" :key="p.id" cx="33%" cy="25%" r="73%">
        <stop stop-color="#fffcdf"/><stop offset=".23" :stop-color="p.light"/><stop offset=".57" :stop-color="p.mid"/><stop offset="1" :stop-color="p.dark"/>
      </radialGradient>
      <clipPath v-for="p in tracks" :id="'planet-disc-'+p.id" :key="'disc-'+p.id"><circle :r="p.size"/></clipPath>
    </defs>
    <g class="planet-tracks">
      <path v-for="p in tracks" :key="p.id" :d="p.path" :stroke="p.trail" stroke-width=".9" opacity=".32"/>
      <path v-for="p in tracks" :key="p.id+'-glow'" :d="p.path" pathLength="100" :stroke="p.trail" stroke-width="1.65" stroke-linecap="round" stroke-dasharray="7 93" opacity=".46">
        <animate attributeName="stroke-dashoffset" from="-9" to="-109" :dur="(p.seconds*.76)+'s'" repeatCount="indefinite"/>
      </path>
    </g>
    <g v-for="p in tracks" :key="p.id" class="planet-body" :data-planet="p.id">
      <animateMotion :path="p.path" :dur="p.seconds+'s'" repeatCount="indefinite" calcMode="paced"/>
      <circle class="planet-halo" :r="p.size+3.5" :fill="p.trail" opacity=".3" :style="{ '--planet-glow':p.trail }"/>
      <circle :r="p.size" :fill="'url(#planet-fill-'+p.id+')'" :stroke="p.light" stroke-opacity=".63" stroke-width=".6"/>
      <g :clip-path="'url(#planet-disc-'+p.id+')'">
        <g class="planet-surface" :transform="'rotate('+(p.tilt * .53)+')'">
          <template v-if="p.id === 'amber' || p.id === 'ice' || p.id === 'aqua'">
            <path v-for="(band,i) in bands" :key="band" :d="band" :transform="'scale('+(p.size/20)+')'"
              :stroke="i % 2 ? p.dark : p.light" :stroke-width="i % 2 ? 3.2 : 1.3" :stroke-opacity="i % 2 ? .36 : .55"/>
            <ellipse v-if="p.id === 'amber'" :cx="p.size*.38" :cy="p.size*.16" :rx="p.size*.26" :ry="p.size*.1" fill="#743840" opacity=".8"/>
          </template>
          <template v-else>
            <path d="M-18-5C-14-12-7-15-2-11S9-11 12-7 5 1 0 0-7 7-11 5Z M2 8C9 2 14 5 18 10L16 17 6 18Z"
              :transform="'scale('+(p.size/20)+')'" :fill="p.mid" opacity=".72"/>
            <g v-for="(c,i) in craters" :key="i" :transform="'scale('+(p.size/20)+')'">
              <circle :cx="c[0]" :cy="c[1]" :r="c[2]" :fill="p.dark" fill-opacity=".48" :stroke="p.light" stroke-opacity=".42" stroke-width=".6"/>
              <path :d="'M'+(c[0]-c[2]*.65)+' '+c[1]+' q 0 '+(-c[2]*.65)+' '+c[2]*.7+' '+(-c[2]*.75)" :stroke="p.light" stroke-opacity=".6" stroke-width=".5"/>
            </g>
          </template>
          <ellipse :rx="p.size*.92" :ry="p.size*.9" cx="-2" cy="-3" fill="none" :stroke="p.light" stroke-width=".7" opacity=".22"/>
        </g>
      </g>
      <g v-if="p.id === 'amber' || p.id === 'orchid'" class="planet-moon">
        <animateMotion path="M 25 0 A 25 12 0 1 1 -25 0 A 25 12 0 1 1 25 0" :dur="p.id === 'amber' ? '4.5s' : '5.8s'" repeatCount="indefinite"/>
        <circle r="3.4" fill="#fff1be" opacity=".15"/><circle r="2.3" fill="#e7f6ff"/>
      </g>
      <g v-if="p.rings" transform="rotate(-22)">
        <ellipse rx="29" ry="8" stroke="#e9b694" stroke-opacity=".22" stroke-width="4"/><ellipse rx="28" ry="7" stroke="#f9d7aa" stroke-opacity=".52" stroke-width=".8"/>
        <path d="M-28 0a28 7 0 0 0 56 0M-24 0a24 4.7 0 0 0 48 0" stroke="#ffe9b0" stroke-opacity=".9" stroke-width="1.15"/>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.portrait-planetarium {position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
.planet-halo { filter:drop-shadow(0 0 5px var(--planet-glow)); }
</style>
