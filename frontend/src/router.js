import { createRouter, createWebHistory } from 'vue-router'
import Inicio from './views/Inicio.vue'

const routes = [
  { path: '/', component: Inicio, meta: { menu: 'Início', icone: 'bi-house-door', ordem: 0 } },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
