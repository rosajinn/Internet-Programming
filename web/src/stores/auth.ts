import { defineStore } from 'pinia'
import { ref } from 'vue'

export type Role = 'Student' | 'Teacher'

interface User {
    name: string
    email: string
    role: Role
}

const STORAGE_KEY = 'atms-demo-user'

function loadUser(): User | null {
    try {
        const saved = sessionStorage.getItem(STORAGE_KEY)

    if (!saved) return null

        const parsed: unknown = JSON.parse(saved)

    if (
        typeof parsed === 'object' &&
        parsed !== null &&
        'name' in parsed &&
        'email' in parsed &&
        'role' in parsed &&
        typeof parsed.name === 'string' &&
        typeof parsed.email === 'string' &&
        (parsed.role === 'Student' || parsed.role === 'Teacher')
    ) {
        return {
        name: parsed.name,
        email: parsed.email,
        role: parsed.role
        }
    }
    } catch {
    sessionStorage.removeItem(STORAGE_KEY)
    }

    return null
}

export const useAuth = defineStore('auth', () => {
    const user = ref<User | null>(loadUser())

    function login(email: string, role: Role) {
    const newUser: User = {
        name: email.split('@')[0] || 'User',
        email,
        role
    }

    user.value = newUser

    sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newUser)
    )
    }

    function logout() {
    user.value = null
    sessionStorage.removeItem(STORAGE_KEY)
    }

    return {
    user,
    login,
    logout
    }
})