<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useAssignments } from '../stores/assignments'

const store = useAssignments()

const currentMonth = ref(new Date())

onMounted(() => {
    if (!store.items.length) {
    void store.load()
    }
})

const monthTitle = computed(() =>
    currentMonth.value.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
    })
)

const days = computed(() => {
    const year = currentMonth.value.getFullYear()
    const month = currentMonth.value.getMonth()

    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(
    year,
    month + 1,
    0
    ).getDate()

const result: (number | null)[] = []

    for (let i = 0; i < firstDay; i++) {
    result.push(null)
    }

    for (let day = 1; day <= daysInMonth; day++) {
    result.push(day)
    }

return result
})

function changeMonth(amount: number) {
    currentMonth.value = new Date(
    currentMonth.value.getFullYear(),
    currentMonth.value.getMonth() + amount,
    1
    )
}

function dateString(day: number) {
    const year = currentMonth.value.getFullYear()
    const month = String(
    currentMonth.value.getMonth() + 1
    ).padStart(2, '0')

return `${year}-${month}-${String(day).padStart(2, '0')}`
}

function assignmentsForDay(day: number) {
    const date = dateString(day)

    return store.items.filter(
    assignment =>
        assignment.dueDate === date ||
        assignment.plannedDate === date
    )
}

function startDrag(event: DragEvent, id: number) {
    event.dataTransfer?.setData(
    'assignmentId',
    String(id)
    )
}

function dropAssignment(
    event: DragEvent,
    day: number
) {
    event.preventDefault()

    const id = Number(
    event.dataTransfer?.getData('assignmentId')
    )

    if (!Number.isFinite(id) || id <= 0) {
    return
    }

    store.updatePlannedDate(id, dateString(day))
}
</script>

<template>
<div class="calendar-page">
    <div class="calendar-header">
        <div>
        <h1>My Calendar</h1>
        <p class="muted">
            Track deadlines and organize your study schedule.
        </p>
        </div>

    <div class="calendar-navigation">
        <button @click="changeMonth(-1)">Previous</button>

        <h2>{{ monthTitle }}</h2>

        <button @click="changeMonth(1)">Next</button>
    </div>
    </div>

    <div class="calendar-weekdays">
        <div
        v-for="day in [
            'Sun', 'Mon', 'Tue', 'Wed',
            'Thu', 'Fri', 'Sat'
        ]"
        :key="day"
        >
        {{ day }}
        </div>
    </div>

    <p v-if="store.loading">
        Loading calendar...
    </p>

    <p v-else-if="store.error" class="error">
        {{ store.error }}
    </p>

    <div v-else class="calendar-grid">
        <div
        v-for="(day, index) in days"
        :key="index"
        class="calendar-day"
        :class="{ 'empty-day': day === null }"
        @dragover.prevent
        @drop="day !== null && dropAssignment($event, day)"
        >
        <template v-if="day !== null">
            <strong>{{ day }}</strong>

        <div
            v-for="assignment in assignmentsForDay(day)"
            :key="assignment.id"
            class="calendar-event"
            :class="{ important: assignment.important }"
            draggable="true"
            @dragstart="startDrag($event, assignment.id)"
        >
            <RouterLink
                :to="`/assignments/${assignment.id}`"
            >
            {{ assignment.important ? '★ ' : '' }}
            {{ assignment.title }}
            </RouterLink>

            <small
                v-if="assignment.dueDate === dateString(day)"
            >
                Deadline
            </small>

            <small v-else>
                Study plan
            </small>
        </div>
        </template>
        </div>
    </div>
</div>
</template>