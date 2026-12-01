import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './composables/reveal'
import './styles/main.css'
import './styles/motion.css'
import './styles/editorial.css'
import './styles/prism.css'

createApp(App).directive('reveal', reveal).mount('#app')
