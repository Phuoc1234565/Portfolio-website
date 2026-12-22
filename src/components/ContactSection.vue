<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { profile } from '../data/profile'
import Icon from './Icon.vue'

const message = ref('')
const text = ref<HTMLElement>()
let timer: number | undefined
async function copyEmail() {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(profile.email)
    message.value = 'Đã sao chép địa chỉ email'
  } catch {
    if (text.value) {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(text.value)
      selection?.removeAllRanges()
      selection?.addRange(range)
    }
    message.value = 'Chọn Sao chép hoặc nhấn Ctrl + C để lưu email.'
  }
  timer = window.setTimeout(() => message.value = '', 3600)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <section id="contact" aria-labelledby="contact-title" tabindex="-1">
    <div class="studio-art" aria-hidden="true"></div>
    <div class="wrap">
      <div class="contact-copy">
        <h1 id="contact-title">Liên hệ với mình</h1>
        <p>Mình quan tâm đến cơ hội thực tập về web và Android. Nếu bạn có một dự án muốn cùng làm, cứ gửi email cho mình nhé.</p>
        <div class="channels">
          <div class="mail">
            <a :href="'mailto:' + profile.email">
              <span class="symbol">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg>
              </span>
              <span><strong>Gửi email</strong><span ref="text">{{ profile.email }}</span></span>
            </a>
            <button type="button" title="Sao chép email" aria-label="Sao chép email" @click="copyEmail">
              <svg v-if="message.startsWith('Đã')" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>
              <svg v-else viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/></svg>
            </button>
          </div>
          <a class="github" :href="profile.github" target="_blank" rel="noopener">
            <span class="symbol"><Icon name="github"/></span>
            <span><strong>GitHub</strong><span>@{{ profile.github.split('/').at(-1) }}</span></span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M14 3h7v7m0-7L10 14"/></svg>
          </a>
          <div class="notice" role="status">{{ message }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#contact {
  isolation:isolate; position:relative; display:grid; align-items:center; min-height:calc(100svh - var(--header) - 5rem);
  background:#0b231c; color:#f7f9ed;
}
.studio-art {
  position:absolute; inset:0; z-index:-1;
  background:linear-gradient(90deg,#0b231c 0%,#0b231cdc 26%,transparent 57%),url('/contact-studio.webp') center right/cover no-repeat;
}
.contact-copy { padding-block:clamp(3.8rem,8vw,8.5rem); width:min(43%,32rem) }
h1 { font:760 clamp(2.3rem,4.4vw,4.7rem)/1.12 var(--sans); letter-spacing:-.065em; text-wrap:balance }
p { max-width:40ch; font-size:clamp(1rem,1.3vw,1.15rem); line-height:1.7; margin:1.23rem 0 2rem; color:#ceded4 }
.channels { position:relative; max-width:27rem; display:grid; gap:.93rem }
.mail,.github { display:flex; align-items:center; border-radius:1.05rem; padding:.95rem 1.15rem; gap:.5rem; transition:background .2s ease }
.mail { background:#d6efb8; color:#102f25 }
.mail:has(a:hover) { background:#e8facd }
a { display:flex; align-items:center; min-width:0; gap:1rem; flex:1 }
a>span:nth-child(2) { min-width:0; display:grid; gap:.06rem; overflow-wrap:anywhere }
strong { font-size:1.1rem; line-height:1.5; letter-spacing:-.03em; font-weight:750 }
a>span:nth-child(2)>span { font-size:.94rem; line-height:1.5; opacity:.85 }
svg { width:1.26rem; height:1.26rem; stroke:currentColor; stroke-width:1.75; fill:none; stroke-linecap:round; stroke-linejoin:round; flex:none }
.symbol { width:2.85rem; height:2.85rem; display:grid; place-items:center; flex:none; background:#122f2513; border-radius:.8rem }
.symbol :is(svg,.icon) { width:1.6rem; height:1.6rem }
.mail button { flex:none; height:44px; width:44px; display:grid; place-content:center; border-radius:.7rem; margin-right:-.49rem }
.mail button:hover { background:#102f251c }
.github { background:#ffffff09; border:1px solid #92b09f88; gap:1rem }
.github .symbol { background:#ffffff13 }
.github:hover { background:#28483a }
.github>svg { margin-left:auto; margin-right:.22rem }
.notice { position:absolute; top:calc(100% + .68rem); left:0; font-weight:600; color:#d6efb8; font-size:.94rem }
#contact :is(button,a):focus-visible { outline-color:#183f2e }
#contact .github:focus-visible { outline-color:#c5ed97 }
@media(min-width:761px) and (max-aspect-ratio:3/2) {
  .studio-art { background-size:100% 100%,auto 100%; background-position:center,87% center }
  .studio-art::after { content:''; position:absolute; inset:0; background:linear-gradient(90deg,#0b231c 27%,#0b231ce0 42%,transparent 61%) }
}
@media(max-width:930px) {
  .contact-copy { width:min(52%,27rem) }
  .mail,.github { padding:.85rem; gap:.5rem }
  a { gap:.62rem }
}
@media(max-width:760px) {
  #contact { display:flex; flex-direction:column; justify-content:space-between; align-items:stretch }
  .contact-copy { width:100%; padding-block:2.8rem 1.8rem; margin-inline:auto; max-width:32rem }
  .channels { max-width:none }
  .studio-art {
    position:relative; order:2; height:clamp(18rem,78vw,29rem);
    background:linear-gradient(180deg,#0b231c,transparent 24%), url('/contact-studio.webp') 99% 67%/cover no-repeat;
  }
  .symbol { width:2.35rem; height:2.35rem }
  a>span:nth-child(2)>span { font-size:.88rem }
  p { margin:1rem 0 1.6rem }
}
@media(max-width:370px) { .symbol { display:none } }
</style>
