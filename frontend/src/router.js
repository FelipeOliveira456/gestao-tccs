import { createRouter, createWebHistory } from 'vue-router'
import Inicio from './views/Inicio.vue'
import Dashboard from './views/Dashboard.vue'
import Listagem from './views/Listagem.vue'
import Tccs from './views/Tccs.vue'
import TccForm from './views/TccForm.vue'
import TccDetalhe from './views/TccDetalhe.vue'

const routes = [
  { path: '/', component: Inicio, meta: { menu: 'Início', icone: 'bi-house-door', ordem: 0 } },
  { path: '/tccs', component: Tccs, meta: { menu: 'TCCs', icone: 'bi-journal-text', ordem: 1 } },
  { path: '/tccs/novo', component: TccForm },
  { path: '/tccs/:id', component: TccDetalhe },
  { path: '/tccs/:id/editar', component: TccForm },
  { path: '/dashboard', component: Dashboard, meta: { menu: 'Dashboard', icone: 'bi-bar-chart-line', ordem: 2 } },
  { path: '/alunos', component: Listagem, props: { entidade: 'alunos' }, meta: { menu: 'Alunos', icone: 'bi-person-badge', ordem: 3 } },
  { path: '/professores', component: Listagem, props: { entidade: 'professores' }, meta: { menu: 'Professores', icone: 'bi-person-workspace', ordem: 4 } },
  { path: '/cursos', component: Listagem, props: { entidade: 'cursos' }, meta: { menu: 'Cursos', icone: 'bi-journal-bookmark', ordem: 5 } },
  { path: '/departamentos', component: Listagem, props: { entidade: 'departamentos' }, meta: { menu: 'Departamentos', icone: 'bi-building', ordem: 6 } },
  { path: '/unidades', component: Listagem, props: { entidade: 'unidades' }, meta: { menu: 'Unidades', icone: 'bi-bank', ordem: 7 } },
  { path: '/:resto(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
