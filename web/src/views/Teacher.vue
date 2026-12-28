<script setup lang="ts">
    import {onMounted,computed} from 'vue';
    import {useAssignments} from '../stores/assignments';
    
    const store=useAssignments();
    onMounted(()=>{void store.load()});
    const count=computed(()=>store.items.length)
</script>

<template>
    <h1>Teacher Dashboard</h1>
    <p class="muted">Manage assignments and review student progress.</p>
    <div class="stats">
        <div class="stat lilac"><strong>{{count}}</strong> Assignments</div>
        <div class="stat mint"><strong>4</strong> Mock submissions</div>
        <div class="stat pink"><strong>2</strong> To grade</div>
    </div>
    <section class="panel">
        <h2>Quick actions</h2>
        <div class="row">
            <RouterLink to="/teacher/assignments">Manage assignments →</RouterLink>
        </div>
        <div class="row">
            <RouterLink to="/teacher/submissions">Review submissions →</RouterLink>
        </div>
    </section>
</template>