import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './composables/reveal'
import './styles/main.css'
import './styles/motion.css'
import './styles/portfolio-ux.css'
document.documentElement.classList.add('portfolio-ux')

createApp(App).directive('reveal', reveal).mount('#app')
