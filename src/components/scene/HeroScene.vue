<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
const host = ref<HTMLElement>()
let dispose = () => {}
onMounted(() => {
  const el = host.value!
  let alive = true, visible = false, pending = false
  let scene: Awaited<ReturnType<typeof import('./orbit').createOrbit>> | undefined
  function enabled() { return alive && visible && !document.hidden && document.documentElement.dataset.paused === 'false' }
  async function sync() {
    if (!enabled()) { scene?.pause(); return }
    if (scene) { scene.start(); return }
    if (pending) return
    pending = true
    try {
      const { createOrbit } = await import('./orbit')
      if (enabled()) { scene = createOrbit(el); scene.start() }
    } catch { /* CSS artwork remains visible. */ }
    finally { pending = false }
  }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
  const prefs = new MutationObserver(sync)
  observer.observe(el)
  prefs.observe(document.documentElement, {attributes:true,attributeFilter:['data-paused']})
  document.addEventListener('visibilitychange',sync)
  dispose = () => { alive=false; observer.disconnect(); prefs.disconnect(); document.removeEventListener('visibilitychange',sync); scene?.dispose() }
})
onUnmounted(()=>dispose())
</script>
<template><div ref="host" class="orbit" aria-hidden="true"></div></template>
