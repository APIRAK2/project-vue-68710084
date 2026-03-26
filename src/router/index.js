import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',

    component: () => import( '../views/AboutView.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import( '../views/Contact.vue')
  },
  {
    path: '/product_api',
    name: 'product_api',
    component: () => import( '../views/Product.api.vue')
  },
  {
    path: '/product_list',
    name: 'product_list',
    component: () => import( '../views/Product_list.vue')
  },
  {
    path: '/gold.vue',
    name: 'gold.vue',
    component: () => import( '../views/gold.vue')
  },
  {
    path: '/Show_customer',
    name: 'Show_customer',
    component: () => import( '../views/Show_customer.vue')
  },
  {
    path: '/Show_employees',
    name: 'Show_employees',
    component: () => import( '../views/Show_employees.vue')
  },
  {
    path: '/Register',
    name: 'Register',
    component: () => import( '../views/Register.vue')
  },
  {
  path: '/add_employees',
  name: 'add_employees',
  component: () => import( '../views/add_employees.vue')
  }
  

]
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
