<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from './stores/auth'

const auth = useAuth()
const router = useRouter()

function handleLogout() {
    auth.logout()
    void router.push('/login')
}
</script>

<template>
<div class="shell">
    <aside v-if="auth.user" class="sidebar">
    <div class="brand">🎓 ATMS</div>

    <!-- STUDENT MENU -->
    <nav v-if="auth.user.role === 'Student'">
        <RouterLink to="/dashboard">Dashboard</RouterLink>
        <RouterLink to="/assignments">My Assignments</RouterLink>
        <RouterLink to="/tasks">My Tasks</RouterLink>
        <RouterLink to="/calendar">Calendar</RouterLink>
    </nav>

    <!-- TEACHER MENU -->
    <nav v-else>
        <RouterLink to="/teacher">Teacher Dashboard</RouterLink>
        <RouterLink to="/teacher/assignments">Manage Assignments</RouterLink>
        <RouterLink to="/teacher/submissions">Review Submissions</RouterLink>
    </nav>

    <div class="sidefoot">
        <p>{{ auth.user.name }}</p>
        <p>{{ auth.user.role }}</p>

        <button 
            type="button"
            @click="handleLogout"
        >Logout</button>
    </div>

    </aside>

    <main>
        <header class="top">
        <span>Assignment Tracker and Task Management System</span>
        <span v-if="auth.user" class="badge">
            {{ auth.user.role }}  
        </span>
        </header>

    <div class="content">
        <RouterView />
    </div>

    </main>

</div>
</template>