<script setup lang="ts">
const markUrl = import.meta.env.BASE_URL + 'favicon.svg?v=3'
</script>

<template>
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <image :href="markUrl" width="32" height="32"/>
  </svg>
</template>
