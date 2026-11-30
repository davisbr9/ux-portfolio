import { createApp } from 'vue'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import '@fontsource/atkinson-hyperlegible/400-italic.css'
import './assets/base.css'
import App from './App.vue'
import router from './router.js'

createApp(App).use(router).mount('#app')
