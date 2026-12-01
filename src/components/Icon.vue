<script setup lang="ts">
defineProps<{ name: 'github' | 'menu' | 'close' | 'moon' | 'sun' | 'scan' | 'fruit' | 'code' | 'book' }>()
</script>
<template>
  <span v-if="name === 'github'" class="icon github-mark" aria-hidden="true"></span>
  <svg v-else class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-if="name === 'menu'" d="M3 7h18M3 12h18M3 17h18"/>
    <path v-if="name === 'close'" d="m5 5 14 14m0-14L5 19"/>
    <path v-if="name === 'moon'" d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z"/>
    <g v-if="name === 'sun'"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2"/></g>
    <g v-if="name === 'scan'"><path d="M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4"/><rect x="5" y="9" width="14" height="6" rx="1.5"/><path d="M8 12h2m3 0h3"/></g>
    <g v-if="name === 'fruit'"><path d="m3 10 17 6a9 9 0 0 1-17-6Zm1 3a7 7 0 0 0 13 5M14 8l3-4m0 6 4-2"/></g>
    <path v-if="name === 'code'" d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-16-2 20"/>
    <g v-if="name === 'book'"><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1Zm9 1v14"/></g>
  </svg>
</template>
