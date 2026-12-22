<script setup lang="ts">
defineProps<{ name: 'github' | 'menu' | 'close' | 'moon' | 'sun' | 'scan' | 'fruit' | 'code' | 'book' | 'layers' | 'person' | 'video' | 'play' | 'audio' | 'braces' | 'device' | 'database' | 'triangle' | 'cloud' | 'route' | 'up-right' | 'down' | 'left' | 'right' | 'up' }>()
</script>
<template>
  <span v-if="name === 'github'" class="icon github-mark" aria-hidden="true"></span>
  <svg v-else class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-if="name === 'up-right'" d="M5 19 19 5M9 5h10v10"/>
    <path v-if="name === 'down'" d="M12 4v16m-6-6 6 6 6-6"/>
    <path v-if="name === 'up'" d="M12 20V4m-6 6 6-6 6 6"/>
    <path v-if="name === 'left'" d="M20 12H4m7-7-7 7 7 7"/>
    <path v-if="name === 'right'" d="M4 12h16m-7-7 7 7-7 7"/>
    <path v-if="name === 'menu'" d="M3 7h18M3 12h18M3 17h18"/>
    <path v-if="name === 'close'" d="m5 5 14 14m0-14L5 19"/>
    <path v-if="name === 'moon'" d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z"/>
    <g v-if="name === 'sun'"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2"/></g>
    <g v-if="name === 'scan'"><path d="M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4"/><rect x="5" y="9" width="14" height="6" rx="1.5"/><path d="M8 12h2m3 0h3"/></g>
    <g v-if="name === 'fruit'"><path d="m3 10 17 6a9 9 0 0 1-17-6Zm1 3a7 7 0 0 0 13 5M14 8l3-4m0 6 4-2"/></g>
    <path v-if="name === 'code'" d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-16-2 20"/>
    <g v-if="name === 'book'"><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1Zm9 1v14"/></g>
    <g v-if="name === 'layers'"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></g>
    <g v-if="name === 'person'"><circle cx="12" cy="8" r="3.4"/><path d="M4.5 21v-2a4.5 4.5 0 0 1 4.5-4.5h6a4.5 4.5 0 0 1 4.5 4.5v2"/></g>
    <g v-if="name === 'video'"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></g>
    <path v-if="name === 'play'" d="M8 5v14l12-7L8 5Z"/>
    <path v-if="name === 'audio'" d="M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"/>
    <path v-if="name === 'braces'" d="M9 4H7a2 2 0 0 0-2 2v3a3 3 0 0 1-2 3 3 3 0 0 1 2 3v3a2 2 0 0 0 2 2h2m6-16h2a2 2 0 0 1 2 2v3a3 3 0 0 0 2 3 3 3 0 0 0-2 3v3a2 2 0 0 1-2 2h-2"/>
    <g v-if="name === 'device'"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 18h4"/></g>
    <g v-if="name === 'database'"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></g>
    <path v-if="name === 'triangle'" d="m12 4 9 16H3l9-16Z" fill="currentColor"/>
    <path v-if="name === 'cloud'" d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11.5-1A4.5 4.5 0 0 0 7 18Z"/>
    <g v-if="name === 'route'"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-3a2 2 0 0 1 0-4h5"/></g>
  </svg>
</template>
