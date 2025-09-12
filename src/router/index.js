import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CapituloView from '../views/CapituloView.vue'
import SecaoView from '../views/SecaoView.vue'
import PontoView from '../views/PontoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/capitulo/:id',
      name: 'capitulo',
      component: CapituloView,
      props: true
    },
    {
      path: '/capitulo/:capituloId/:secaoId',
      name: 'secao',
      component: SecaoView,
      props: true
    },
    {
      path: '/capitulo/:capituloId/:secaoId/:pontoId',
      name: 'ponto',
      component: PontoView,
      props: true
    },
    // Redirecionamento para rotas antigas (se necessário)
    {
      path: '/:secao',
      redirect: to => {
        // Tentar mapear rotas antigas para novas
        const oldToNewMap = {
          'equidade': 'cap-1',
          'contribuir': 'cap-2', 
          'calor': 'cap-3'
        }
        const newId = oldToNewMap[to.params.secao]
        return newId ? { name: 'capitulo', params: { id: newId } } : '/'
      }
    }
  ]
})

export default router