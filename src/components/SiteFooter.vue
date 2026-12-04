<script setup lang="ts">
import { profile } from '../data/profile'
import FlowerMark from './FlowerMark.vue'
import Icon from './Icon.vue'

</script>

<template>
  <footer id="contact" class="site-footer" tabindex="-1">
    <div class="wrap">
      <div class="footer-grid">
        <div v-reveal class="footer-copy">
          <p class="footer-label"><FlowerMark/> Kết nối</p>
          <h2>Cùng làm một điều <em>hay ho.</em></h2>
          <p>Mình là {{ profile.fullName }}. Bạn muốn trao đổi về một dự án hoặc cơ hội thực tập? Gửi mình một email nhé.</p>
        </div>
        <nav v-reveal="1" class="footer-links" aria-label="Liên hệ">
          <a class="contact-row contact-main" :href="'mailto:' + profile.email">
            <span><strong>Gửi email</strong><small>{{ profile.email }}</small></span><span aria-hidden="true">↗</span>
          </a>
          <a class="contact-row" :href="profile.github">
            <span class="contact-social"><Icon name="github"/><strong>GitHub</strong></span><span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
      <div class="footer-bottom">
        <small>© {{ profile.fullName }}</small>
        <div>
          <a href="/#top">Về đầu trang <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer{background:#122f25;color:#f7f6e9}
.footer-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(1.2rem,6vw,5rem);align-items:end;padding-block:clamp(2.2rem,5.2vw,4.2rem) clamp(1.6rem,3vw,2.6rem)}
.footer-label{display:flex;align-items:center;gap:.55rem;letter-spacing:.15em;text-transform:uppercase;font-size:.72rem;font-weight:720;color:#c6e4a4}
.footer-label svg{width:1.35rem;height:1.35rem}
.footer-copy h2{margin:.65rem 0 .7rem;font:530 clamp(2.15rem,4.5vw,4.3rem)/1.1 var(--serif);letter-spacing:-.06em}
.footer-copy h2 em{color:#c6e4a4}
.footer-copy p:last-child{max-width:38ch;color:#cadbcf;font-size:.94rem}
.footer-links{display:grid;gap:.6rem;width:100%;max-width:25rem;justify-self:end}
.contact-row{display:flex;justify-content:space-between;align-items:center;gap:.85rem;min-height:3rem;padding:.65rem .9rem;border:1px solid #688779;border-radius:.55rem}
.contact-row:hover{background:#28493b}
.contact-main{color:#142c22;background:#dcf1af;border-color:#dcf1af}
.contact-main:hover{background:#f0facd}
.contact-row small{display:block;overflow-wrap:anywhere;font-size:.82rem}
.contact-social{display:inline-flex;align-items:center;gap:.65rem}
.footer-bottom{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0 1rem;padding:.3rem 0;border-top:1px solid #577364;color:#c6d7ca;font-size:.82rem}
.footer-bottom div{display:flex;gap:1.2rem;flex-wrap:wrap}
.footer-bottom a{min-height:44px;display:inline-flex;align-items:center;gap:.3rem}
.footer-bottom a:hover{text-decoration:underline;text-underline-offset:.3rem}
:focus-visible{outline-color:#d7efad}
@media(max-width:660px){.footer-grid{grid-template-columns:1fr}.footer-links{justify-self:start}.footer-bottom div{gap:.85rem}}
</style>
