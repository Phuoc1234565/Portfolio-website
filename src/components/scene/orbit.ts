import {
  Scene, PerspectiveCamera, WebGLRenderer, Group, BufferGeometry, Float32BufferAttribute,
  Points, ShaderMaterial, AdditiveBlending, Color, Vector2,
} from 'three'

const vertex = `
attribute float aSize;
attribute float aPhase;
attribute vec3 aTint;
uniform float uTime;
uniform float uDpr;
varying vec3 vTint;
varying float vPulse;
void main() {
  vTint = aTint;
  vPulse = 0.76 + 0.24 * sin(uTime * 2.1 + aPhase);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_PointSize = clamp(aSize * uDpr * (7.0 / -p.z) * (0.9 + 0.1 * vPulse), 1.0, 15.0);
}
`
const fragment = `
varying vec3 vTint;
varying float vPulse;
uniform float uStrength;
void main() {
  float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
  if (r > 1.0) discard;
  float halo = pow(1.0 - r, 2.1);
  float core = 1.0 - smoothstep(0.0, 0.44, r);
  float a = (halo * 0.63 + core * 0.65) * vPulse * uStrength;
  gl_FragColor = vec4(mix(vTint, vec3(1.0, 0.98, 0.87), core * 0.46), a);
}
`

export function createOrbit(host: HTMLElement) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' })
  if (!context) throw new Error('WebGL2 unavailable')
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: false })
  const dpr = Math.min(devicePixelRatio, 1.35)
  renderer.setPixelRatio(dpr)
  const scene = new Scene(), camera = new PerspectiveCamera(45, 1, .1, 30)
  const galaxy = new Group()
  scene.add(galaxy)
  let seed = 7829
  function rand() { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296 }
  function noise() { return (rand() + rand() + rand() - 1.5) / 1.5 }

  const gold = new Color('#ffe7a2'), mint = new Color('#79fbd5'), lilac = new Color('#94a1ff')
  const tint = new Color()
  function makeField(count: number, deep: boolean) {
    const pos: number[] = [], sizes: number[] = [], phases: number[] = [], colors: number[] = []
    for (let i = 0; i < count; i++) {
      const r = deep ? 2.7 + rand() * 2.2 : .09 + Math.pow(rand(), .82) * 3.55
      const t = Math.min(1, r / 3.6)
      const arm = i % 4
      const angle = deep ? rand() * Math.PI * 2 : arm * Math.PI / 2 + Math.pow(r, .83) * 1.86 + noise() * (.34 + .94 * t)
      const spread = deep ? 0 : noise() * (.09 + .36 * t)
      pos.push(Math.cos(angle) * (r + spread), Math.sin(angle) * (r + spread), deep ? -1.2 - rand() * 1.6 : noise() * (.12 + .26 * t))
      const base = deep ? 1 + Math.pow(rand(), 4) * 3 : 1.55 + Math.pow(rand(), 4) * 7
      sizes.push(base)
      phases.push(rand() * Math.PI * 2)
      tint.copy(gold).lerp(arm % 2 === 0 ? mint : lilac, Math.min(1, t * 1.5))
      if (!deep && rand() < .075) tint.lerp(gold, .6)
      colors.push(tint.r, tint.g, tint.b)
    }
    const geo = new BufferGeometry()
    geo.setAttribute('position', new Float32BufferAttribute(pos, 3))
    geo.setAttribute('aSize', new Float32BufferAttribute(sizes, 1))
    geo.setAttribute('aPhase', new Float32BufferAttribute(phases, 1))
    geo.setAttribute('aTint', new Float32BufferAttribute(colors, 3))
    const mat = new ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment,
      uniforms: { uTime: { value: 0 }, uDpr: { value: dpr }, uStrength: { value: deep ? .58 : 1 } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
    })
    const points = new Points(geo, mat)
    points.frustumCulled = false
    return { geo, mat, points }
  }

  const small = host.clientWidth < 430
  const arms = makeField(small ? 2600 : 4800, false)
  const stars = makeField(small ? 140 : 300, true)
  galaxy.add(arms.points)
  scene.add(stars.points)
  const pointer = new Vector2()
  const panel = host.parentElement
  let running = false, last = 0, elapsed = 0, disposed = false

  function fit() {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight)
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.position.z = camera.aspect < 1 ? 7.8 / Math.max(.83, camera.aspect) : 7.8
    camera.updateProjectionMatrix()
  }
  function track(event: PointerEvent) {
    if (!running || event.pointerType === 'touch' || !panel) return
    const b = panel.getBoundingClientRect()
    pointer.set((event.clientX - b.left) / b.width * 2 - 1, (event.clientY - b.top) / b.height * 2 - 1)
  }
  function center() { pointer.set(0, 0) }

  canvas.dataset.orbit = 'galaxy'
  host.append(canvas)
  fit()
  const resize = new ResizeObserver(fit)
  resize.observe(host)
  panel?.addEventListener('pointermove', track, { passive: true })
  panel?.addEventListener('pointerleave', center)
  function pause() { running = false; renderer.setAnimationLoop(null); canvas.style.visibility = 'hidden'; center() }
  function lost(event: Event) { event.preventDefault(); pause(); delete canvas.dataset.ready }
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', () => { if (!disposed && panel && !panel.classList.contains('is-offscreen') && !document.hidden && document.documentElement.dataset.paused === 'false') start() })
  function start() {
    if (running || disposed || renderer.getContext().isContextLost()) return
    running = true; last = 0; canvas.style.visibility = 'visible'
    renderer.setAnimationLoop(time => {
      if (last && time - last < 30) return
      elapsed += last ? Math.min(time - last, 72) / 1000 : 0
      last = time
      arms.points.rotation.z = elapsed * .18
      galaxy.rotation.x += (.48 + Math.sin(elapsed * .55) * .12 - pointer.y * .16 - galaxy.rotation.x) * .08
      galaxy.rotation.y += (-.14 + pointer.x * .21 - galaxy.rotation.y) * .08
      galaxy.rotation.z = -.24 + Math.sin(elapsed * .27) * .09
      stars.points.rotation.z = -elapsed * .022
      arms.mat.uniforms.uTime.value = stars.mat.uniforms.uTime.value = elapsed
      renderer.render(scene, camera)
      if (!canvas.dataset.ready) canvas.dataset.ready = 'true'
    })
  }
  return {
    start, pause,
    dispose() {
      disposed = true; pause(); resize.disconnect()
      panel?.removeEventListener('pointermove', track); panel?.removeEventListener('pointerleave', center)
      canvas.removeEventListener('webglcontextlost', lost)
      for (const field of [arms, stars]) { field.geo.dispose(); field.mat.dispose() }
      renderer.dispose(); canvas.remove()
    }
  }
}
