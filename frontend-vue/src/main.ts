import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './styles/globals.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('./views/Home.vue'),
    },
    {
      path: '/:category',
      name: 'category',
      component: () => import('./views/Home.vue'),
      props: true,
    },
  ],
})

const app = createApp(App)
app.use(router)
app.mount('#app')

