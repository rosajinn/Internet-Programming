<script setup lang="ts">
import {onMounted,computed} from 'vue';
import {useAssignments} from '../stores/assignments';
import {useAuth} from '../stores/auth';

const store=useAssignments(),
    auth=useAuth();
    onMounted(()=>{void store.load()});

const pending=computed(()=>store.items.filter(x=>x.status==='Pending').length),
    done=computed(()=>store.items.filter(x=>x.status==='Completed').length)
    
</script>

<template>
    <h1>Dashboard</h1>
    <p class="muted">Welcome back, {{auth.user?.name ?? 'Student'}}!</p>
    <div class="stats">
        <div class="stat lilac">
            <strong>{{pending}}</strong> Pending
        </div>
        <div class="stat mint">
            <strong>{{done}}</strong> Completed
        </div>
        <div class="stat pink">
            <strong>{{store.items.length}}</strong> Total
        </div>
    </div>
    <section class="panel">
        <h2>Upcoming deadlines</h2>
        <p v-if="store.loading">Loading assignments...</p>
        <p v-else-if="store.error" class="error">{{store.error}}</p>
        <p v-else-if="!store.items.length">No assignments found.</p>
        <div v-for="a in store.items" :key="a.id" class="row">
            <RouterLink :to="'/assignments/'+a.id">{{a.title}}</RouterLink>
            <span>{{a.dueDate}}</span>
        </div>
    </section>
</template>