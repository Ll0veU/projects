import { createApp } from 'vue'
import { applyInitialTheme } from './theme.js'
import { applyInitialLang } from './lang.js'
import App from './App.vue'
import './style.css'

applyInitialTheme()
applyInitialLang()
createApp(App).mount('#app')
