import {defineStore} from 'pinia'
import {ref} from 'vue'
import {getAssignments,type Assignment} from '../services/assignmentService'
export const useAssignments=defineStore('assignments',()=>{
    const items=ref<Assignment[]>([]),loading=ref(false),error=ref('')

async function load()
{loading.value=true;error.value='';
    try{items.value=await getAssignments()}
    catch(e){error.value=e instanceof Error?e.message:'Unexpected error'}
    finally{loading.value=false}}
function add(item:Omit<Assignment,'id'>)
{items.value.unshift({...item,id:Date.now()})}

function remove(id:number){items.value=items.value.filter(x=>x.id!==id)}

function toggleImportant(id:number) {

const assignment = items.value.find(
    item => item.id === id)
if(assignment){
    assignment.important=!assignment.important
}
}

function updatePlannedDate(
    id: number,
    newDate: string
) {
    const assignment = items.value.find(
    item => item.id === id
    )

    if (assignment) {
    assignment.plannedDate = newDate
    }
}

return {
    items,
    loading,
    error,
    load,
    add,
    remove,
    toggleImportant,
    updatePlannedDate
    }
})
