<template>
  <img class="dino" src="/rex.png" width="38" height="38" alt="" aria-hidden="true"/>
</template>

<style scoped>
.dino { width:2.38rem; height:2.38rem; flex:none; object-fit:contain }
[data-theme=dark] .dino { filter:drop-shadow(0 0 1px #e7ffcf) }
@media(hover:hover) {
  [data-paused=false] .dino { transition:transform .26s ease }
  a:hover .dino { transform:rotate(-9deg) }
}
</style>
