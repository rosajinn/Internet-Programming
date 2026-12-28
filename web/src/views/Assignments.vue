<script setup lang="ts">
import {onMounted,ref,computed} from 'vue';
import {useAssignments} from '../stores/assignments';
import {useAuth} from '../stores/auth';

const store=useAssignments(),
    auth=useAuth(),
    query=ref(''),  
    status=ref('All'),
    showForm=ref(false),
    title=ref(''),
    subject=ref(''),
    due=ref(''),
    formError=ref(''),
    demoError=ref(false);
    onMounted(()=>{void store.load()});

const filtered=computed(
    ()=>store.items.filter(a=>a.title.toLowerCase().includes(query.value.toLowerCase())&&(status.value==='All'||a.status===status.value)));

function create(){formError.value='';if(title.value.trim().length<3||!subject.value.trim()||!due.value){formError.value='Enter a title (3+ characters), subject and due date';return}store.add({title:title.value,subject:subject.value,dueDate:due.value,description:'New assignment created in the mock prototype.',status:'Pending',priority:'Medium'});showForm.value=false;title.value='';subject.value='';due.value=''} </script>
<template>
    <div class="heading">
        <div>
            <h1>Assignments</h1>
            <p class="muted">Browse, filter and manage academic work.</p>
        </div>
        <button v-if="auth.user?.role==='Teacher'" class="primary" @click="showForm=!showForm">+ Create Assignment</button>
    </div>
    <form v-if="showForm" class="panel" @submit.prevent="create"
        ><h2>New assignment</h2>
        <label>Title<input v-model="title"/></label>
        <label>Subject<input v-model="subject"/></label>
        <label>Due date<input v-model="due" type="date"/></label>
        <p v-if="formError" class="error">{{formError}}</p>
        <button class="primary">Save assignment</button>
    </form>
    <div class="toolbar">
        <input v-model="query" placeholder="Search assignments..." aria-label="Search assignments"/>
        <select v-model="status" aria-label="Filter status">
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
        </select>
        <button @click="demoError=!demoError">{{demoError?'Clear demo error':'Show error state'}}</button>
    </div>
    <section class="panel">
        <p v-if="store.loading">Loading assignments...</p>
        <div v-else-if="store.error||demoError">
            <p class="error">Unable to load assignments (demo error state).</p>
            <button @click="demoError=false;store.load()">Retry</button>
        </div>
        <p v-else-if="filtered.length===0">No assignments found. Try a different search or filter.</p>
        <div v-else v-for="a in filtered" :key="a.id" class="row">
            <div>
                <RouterLink :to="'/assignments/'+a.id">
                    <strong>{{a.title}}</strong>
                </RouterLink>
                <p class="muted">{{a.subject}} • Due {{a.dueDate}}</p>
            </div>
            <div>
                <span class="badge">{{a.status}}</span>
                <button v-if="auth.user?.role==='Teacher'" class="small" @click="store.remove(a.id)">Delete</button>
            </div>
        </div>
    </section>
</template>