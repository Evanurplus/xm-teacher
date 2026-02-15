import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    {
      path: '/',
      redirect: '/manager/home'
    },

    {path: '/manager', component: () => import('@/views/Manager.vue'),
      children: [
        { path: 'home', meta:{title:'首页'},  component: () => import('@/views/manager/Home.vue')},
        { path: 'user', meta:{title:'教师信息'},  component: () => import('@/views/manager/User.vue')},
        { path: 'person', meta:{title:'个人中心'},  component: () => import('@/views/manager/Person.vue')},
        { path: 'password', meta:{title:'修改密码'},  component: () => import('@/views/manager/Password.vue')},
        { path: 'admin', meta:{title:'管理员信息'},  component: () => import('@/views/manager/Admin.vue')},
        { path: 'course', meta:{title:'课程信息'},  component: () => import('@/views/manager/Course.vue')},
      ]
    },

    {path: '/front', component: () => import('@/views/Front.vue'),
      children: [
        { path: 'home',  component: () => import('@/views/front/Home.vue')},
        { path: 'person',  component: () => import('@/views/front/Person.vue')},
      ]
    },

    {
      path: '/login',
      component: () => import('@/views/Login.vue')
    },
    {
      path: '/register',
      component: () => import('@/views/Register.vue')
    },
    {
      path: '/404',
      component: () => import('@/views/404.vue')
    },

    {
      path: '/:pathMatch(.*)',
      redirect: '/404'
    }
  ],
})

export default router
