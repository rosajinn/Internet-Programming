<script setup lang="ts">
import {computed,onMounted} from 'vue';
import {useRoute} from 'vue-router';
import {useAssignments} from '../stores/assignments';
const 
    route=useRoute(),
    store=useAssignments();
    onMounted(()=>{if(!store.items.length)void store.load()});
const
    item=computed(()=>store.items.find(x=>x.id===Number(route.params.id)))
</script>
<template>
    <RouterLink to="/assignments">← Back to assignments</RouterLink>
    <p v-if="store.loading">Loading assignment...</p>
    <p v-else-if="store.error" class="error">{{store.error}}</p>
    <section v-else-if="item" class="panel detail">
        <h1>{{item.title}}</h1>
        <button
            type="button"
            @click="store.toggleImportant(item.id)">
            {{ item.important ? '★ Important' : '☆ Mark Important' }}
        </button>
        <p>
            <span class="badge">{{item.subject}}</span>
            <span class="badge">{{item.status}}</span>
        </p>
        <p>
            <strong>Due:</strong> {{item.dueDate}}
        </p>
        <h2>Description</h2>
        <p>{{item.description}}</p>
        <RouterLink class="primary linkbtn" to="/tasks">Manage subtasks</RouterLink>
    </section>
    <p v-else>No assignment found for this ID.</p>
</template>