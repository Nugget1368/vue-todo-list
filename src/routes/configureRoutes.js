// Configure Routes

import { createRouter, createWebHistory } from 'vue-router'
import TodoPage from '../pages/TodoPage.vue'
import OtherPage from '../pages/OtherPage.vue'
import TodoDetail from '../components/Todo/TodoDetail.vue'

const router = createRouter({
    // Configure History
    history: createWebHistory(),
    routes: [
        // Configure Routes
        { path: '/', component: TodoPage },
        { path: '/other', component: OtherPage },
        { path: "/todo/:id", component: TodoDetail, props: true },
    ]
})

export default router