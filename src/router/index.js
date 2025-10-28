import { createRouter, createWebHistory } from 'vue-router'
const IndexPage = () => import('../components/legacy/IndexPage.vue')
const LoginPage = () => import('../components/legacy/LoginPage.vue')
const SignupPage = () => import('../components/legacy/SignupPage.vue')
const DashboardPage = () => import('../components/legacy/DashboardPage.vue')
const TicketsPage = () => import('../components/legacy/TicketsPage.vue')
const TestingPage = () => import('../components/legacy/TestingPage.vue')

const routes = [
  { path: '/', name: 'Home', component: IndexPage },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/signup', name: 'Signup', component: SignupPage },
  { path: '/dashboard', name: 'Dashboard', component: DashboardPage },
  { path: '/tickets', name: 'Tickets', component: TicketsPage },
  { path: '/testing', name: 'Testing', component: TestingPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
