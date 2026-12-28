<script setup lang="ts">
import {ref} from 'vue';
import {useRoute} from 'vue-router';

const route=useRoute(),
    score=ref(''),
    feedback=ref(''),
    message=ref('');

function save()
{const n=Number(score.value);message.value=score.value===''||!Number.isFinite(n)||n<0||n>100?'Enter a score between 0 and 100':'Grade saved in this prototype (not persisted to a server).'} 
</script>
<template>
    <h1>{{route.params.id?'Grade Submission':'Review Submissions'}}</h1>
    <section v-if="!route.params.id" class="panel">
        <div v-for="n in [1,2,3]" :key="n" class="row">
            <span>Student {{n}} • Web Programming Project</span>
            <RouterLink :to="'/teacher/submissions/'+n">Review →</RouterLink>
        </div>
    </section>
    <form v-else class="panel" @submit.prevent="save">
        <h2>Submission #{{route.params.id}}</h2>
        <p>Student: Sample student</p>
        <p>File: project_report.pdf (mock)</p>
        <label>Score (out of 100)
            <input v-model="score" type="number" min="0" max="100"/>
        </label>
        <label>Feedback
            <textarea v-model="feedback" rows="5"/>
        </label>
        <p v-if="message" role="status">{{message}}</p>
        <button class="primary">Save Grade</button>
    </form>
</template>