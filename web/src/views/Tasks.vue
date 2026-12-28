<script setup lang="ts">
    import {ref,computed} from 'vue';
    
    interface Task{id:number;title:string;done:boolean}
    const tasks=ref<Task[]>([{id:1,title:'Research requirements',done:false},{id:2,title:'Design ERD',done:true},{id:3,title:'Write report',done:false}]),
        newTask=ref(''),
        filter=ref('All');
    const visible=computed(()=>tasks.value.filter(t=>filter.value==='All'||(filter.value==='Completed'?t.done:!t.done)));
    function add(){if(newTask.value.trim()){tasks.value.push({id:Date.now(),title:newTask.value.trim(),done:false});newTask.value=''}} 
</script>

<template>
    <h1>My Tasks</h1>
    <section class="panel">
        <form class="toolbar" @submit.prevent="add">
            <input v-model="newTask" placeholder="Add a new task"/>
            <button class="primary">+ Add Task</button>
        </form>
        <div class="tabs">
            <button v-for="x in ['All','Pending','Completed']" :key="x" :class="{selected:filter===x}" @click="filter=x">{{x}}</button>
        </div>
        <p v-if="!visible.length">No tasks in this category.</p>
        <label v-for="t in visible" :key="t.id" class="task">
            <input v-model="t.done" type="checkbox"/>
            <span :class="{done:t.done}">{{t.title}}</span>
        </label>
    </section>
</template>