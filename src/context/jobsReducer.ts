import type { Job, Status } from '../types'

export type JobsAction =
  | { type: 'add'; job: Job }
  | { type: 'move'; id: string; status: Status }
  | { type: 'delete'; id: string }

// A reducer takes the current state and an action, and returns the NEW state.
// It never changes the old array; it always makes a new one.
export function jobsReducer(jobs: Job[], action: JobsAction): Job[] {
  switch (action.type) {
    case 'add':
      return [action.job, ...jobs]
    case 'move':
      return jobs.map((job) =>
        job.id === action.id ? { ...job, status: action.status } : job,
      )
    case 'delete':
      return jobs.filter((job) => job.id !== action.id)
  }
}
