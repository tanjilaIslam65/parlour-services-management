import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import routes from './routes/index.ts'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import RoleApp from "./components/RoleApp.vue";



import { createApp } from 'vue'
import App from './App.vue'


createApp(App).use(routes).mount('#app')
