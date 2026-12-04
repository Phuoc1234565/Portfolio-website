<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps<{ tag: string }>()
const assets = import.meta.glob<string>('../assets/tech/*.svg', { eager: true, query: '?url', import: 'default' })
const named: Record<string, string> = {
  Java: 'java', JavaScript: 'javascript', 'C#': 'csharp', Python: 'python', SQLite: 'sqlite',
  Flask: 'flask', Firebase: 'firebase', 'Cloud Firestore': 'firebase', PostgreSQL: 'postgresql',
  'ASP.NET Core': 'dotnetcore', HTML: 'html5', CSS: 'css3', CameraX: 'camerax', Gradle: 'gradle',
  'Android Studio': 'androidstudio', 'Visual Studio Code': 'vscode', 'Visual Studio': 'visualstudio',
}
const marks = {
  'Android XML': ['braces', 'green'], XML: ['braces', 'green'],
  Media3: ['play', 'amber'], 'Audius API': ['audio', 'violet'],
  SQL: ['database', 'blue'], Supabase: ['database', 'green'],
  Android: ['device', 'green'], 'Android SDK': ['device', 'green'],
  'ML Kit': ['layers', 'blue'], Vercel: ['triangle', 'ink'],
  Canvas: ['layers', 'amber'], SurfaceView: ['device', 'blue'],
  OpenWeather: ['cloud', 'amber'], 'scikit-learn': ['layers', 'blue'], Godot: ['layers', 'blue'],
} as const
const glyph = computed(() => Object.prototype.hasOwnProperty.call(marks, props.tag) ? marks[props.tag as keyof typeof marks] : ['code', 'green'] as const)
const src = computed(() => assets['../assets/tech/' + named[props.tag] + '.svg'])
</script>

<template>
  <span class="case-chip">
    <span :class="['case-chip-mark', 'case-chip-mark--' + (src ? 'brand' : glyph[1])]" aria-hidden="true">
      <img v-if="src" :src="src" width="16" height="16" alt="" />
      <Icon v-else :name="glyph[0]"/>
    </span>
    <span>{{ tag }}</span>
  </span>
</template>
