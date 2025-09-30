import Analitic from '@/pages/Analitic.vue'
import Friends from '@/pages/Friends.vue'
import Login from '@/pages/Login.vue'
import Profile from '@/pages/Profile.vue'
import Registration from '@/pages/Registration.vue'
import TaskList from '@/pages/Tasks.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/registration',
      component: Registration,
      name: 'registration',
    },
    {
      path: '/login',
      component: Login,
      name: 'login',
    },
    {
      path: '/profile',
      component: Profile,
      name: 'profile',
    },
    {
      path: '/',
      component: TaskList,
      name: 'task-list',
    },
    {
      path: '/analitic',
      component: Analitic,
      name: 'analitic',
    },
    {
      path: '/friends',
      component: Friends,
      name: 'friends',
    },
  ],
})

export default router
