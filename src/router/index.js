import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CapituloView from '../views/CapituloView.vue'
import SecaoView from '../views/SecaoView.vue'
import PontoView from '../views/PontoView.vue'
import DetalheView from '../views/DetalheView.vue'
import BuscaView from '../views/BuscaView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/:capituloSlug',
      name: 'capitulo',
      component: CapituloView,
      props: true
    },
    {
      path: '/:capituloSlug/:secaoSlug',
      name: 'secao',
      component: SecaoView,
      props: true
    },
    {
      path: '/:capituloSlug/:secaoSlug/:pontoSlug',
      name: 'ponto',
      component: PontoView,
      props: true
    },
    {
      path: '/:capituloSlug/:secaoSlug/:pontoSlug/:detalheSlug',
      name: 'detalhe',
      component: DetalheView,
      props: true
    },
    {
      path: '/busca',
      name: 'busca',
      component: BuscaView,
      props: route => ({ query: route.query.q })
    },
    // Catch-all 404 route
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFoundView.vue')
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    // always scroll to top
    return { top: 0 }
  },
})

export default router
