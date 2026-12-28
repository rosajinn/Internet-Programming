<script setup lang="ts">
import {ref} from 'vue';
import {useRouter} from 'vue-router';
import {useAuth,type Role} from '../stores/auth';
defineProps<{register?:boolean}>();
const email=ref(''),password=ref(''),name=ref(''),role=ref<Role>('Student'),error=ref('');
const auth=useAuth(),router=useRouter();
function submit(){error.value='';
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)){
    error.value='Enter a valid email address';
    return;
}
if(password.value.length<6){
    error.value='Password must contain at least 6 characters';
    return;
}
auth.login(email.value,role.value);
void router.push(role.value==='Teacher'?'/teacher':'/dashboard');
}
</script>
<template>
    <div class="auth">
        <div class="authhero">
            <div style="font-size:60px">🎓</div>
            <h1>Assignment Tracker</h1>
            <p>Manage assignments, tasks and deadlines efficiently.</p>
        </div>
        <form class="panel" @submit.prevent="submit">
            <h1>{{register?'Create Account':'Welcome back'}}</h1>
            <p class="muted">M1 prototype • Any valid email and 6+ character password</p>
            <label v-if="register">Full name<input v-model="name" placeholder="Your name"/></label>
            <label>Email<input v-model="email" type="email" placeholder="student@example.com"/></label>
            <label>Password<input v-model="password" type="password" placeholder="At least 6 characters"/></label>
            <label>Role<select v-model="role">
                <option>Student</option>
                <option>Teacher</option>
            </select></label>
            <p v-if="error" class="error" role="alert">{{error}}</p>
            <button class="primary">{{register?'Register':'Login'}}</button>
            <p>
                <RouterLink :to="register?'/login':'/register'">
                    {{register?'Already have an account? Login':'Create an account'}}
                </RouterLink>
            </p>
        </form>
    </div>
</template>