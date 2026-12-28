import {
    createRouter,
    createWebHistory
} from 'vue-router'

import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Assignments from '../views/Assignments.vue'
import Detail from '../views/Detail.vue'
import Tasks from '../views/Tasks.vue'
import Teacher from '../views/Teacher.vue'
import Review from '../views/Review.vue'
import Calendar from '../views/Calendar.vue'

import { useAuth, type Role } from '../stores/auth'

const router = createRouter({
    history: createWebHistory(),

    routes: [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/login',
        component: Login
    },
    {
        path: '/register',
        component: Login,
        props: { register: true }
    },

    // Student routes
    {
        path: '/dashboard',
        component: Dashboard,
        meta: { role: 'Student' }
    },
    {
        path: '/assignments',
        component: Assignments,
        meta: { role: 'Student' }
    },
    {
        path: '/assignments/:id',
        component: Detail,
        meta: { role: 'Student' }
    },
    {
        path: '/tasks',
        component: Tasks,
        meta: { role: 'Student' }
    },
    {
        path: '/calendar',
        component: Calendar,
        meta: { role: 'Student' }
    },

    // Teacher routes
    {
        path: '/teacher',
        component: Teacher,
        meta: { role: 'Teacher' }
    },
    {
        path: '/teacher/assignments',
        component: Assignments,
        meta: { role: 'Teacher' }
    },
    {
        path: '/teacher/submissions',
        component: Review,
        meta: { role: 'Teacher' }
    },
    {
        path: '/teacher/submissions/:id',
        component: Review,
        meta: { role: 'Teacher' }
    }
    ]
})

router.beforeEach((to) => {
    const auth = useAuth()

    const requiredRole = to.meta.role as Role | undefined

  // Public pages
    if (!requiredRole) {
    return true
    }

  // Not logged in
    if (!auth.user) {
    return '/login'
    }

  // Wrong role
    if (auth.user.role !== requiredRole) {
    return auth.user.role === 'Teacher'
        ? '/teacher'
        : '/dashboard'
    }

    return true
})

export default router