import { createRouter, createWebHistory } from 'vue-router'
import PortfolioPage from '../views/PortfolioPage.vue'
import FeaturesPage from '../views/FeaturesPage.vue'
import PressPage from '../views/PressPage.vue'
import RecordPage from '../views/RecordPage.vue'
import ContactPage from '../views/ContactPage.vue'
import NotFoundPage from '../views/NotFoundPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: PortfolioPage },
    { path: '/fr', component: PortfolioPage },
    { path: '/features', component: FeaturesPage },
    { path: '/fr/features', component: FeaturesPage },
    { path: '/press', component: PressPage },
    { path: '/fr/press', component: PressPage },
    { path: '/record', component: RecordPage },
    { path: '/fr/record', component: RecordPage },
    { path: '/telegram', component: ContactPage },
    { path: '/fr/telegram', component: ContactPage },
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
})

export default router
