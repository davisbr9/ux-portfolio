import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
import CaseStudy from './views/CaseStudy.vue'

// Hash history means refreshing a case study page never 404s on GitHub Pages.
const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/work/:slug', name: 'case', component: CaseStudy, props: true },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})
