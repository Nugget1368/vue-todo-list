import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './routes/configureRoutes.js'

createApp(App).use(router).mount('#app')
