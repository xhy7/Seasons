// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
// 导入页面组件（注意路径：和index.vue同目录）
import Index from '../components/index.vue'
import Spring from '../components/spring.vue'
import Summer from '../components/summer.vue'
import Explore from '../components/explore.vue'

// 路由规则
const routes = [
  {
    path: '/', // 首页路径
    name: 'Index',
    component: Index
  },
  {
    path: '/spring', // 春季页面路径
    name: 'Spring',
    component: Spring
  },
  {
    path: '/summer', // 夏季页面路径
    name: 'Summer',
    component: Summer
  },
  {
    path: '/explore', // 探索页面路径
    name: 'Explore',
    component: Explore
  },
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(), // 使用 HTML5 历史模式（无#）
  routes
})

export default router