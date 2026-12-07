import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router.js'

createApp(App)
.use(router) // vue-router 사용 
.mount('#app')
