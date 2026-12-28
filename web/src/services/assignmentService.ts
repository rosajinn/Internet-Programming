export interface Assignment {
  id: number
  title: string
  subject: string
  description: string
  dueDate: string
  status: string
  priority: string

  teacherId?: number
  assignedStudentIds?: number[]

  important?: boolean
  plannedDate?: string
}
export async function getAssignments():Promise<Assignment[]> {
  await new Promise(resolve=>setTimeout(resolve,550))
  const response=await fetch('/mock/assignments.json')
  if(!response.ok) throw new Error('Unable to load assignments')
  return await response.json() as Assignment[]
}
