import { createContext, useContext, useEffect, useReducer } from 'react'
import type { Dispatch, ReactNode } from 'react'
import type { Job } from '../types'
import { jobsReducer } from './jobsReducer'
import type { JobsAction } from './jobsReducer'
import { loadJobs, saveJobs } from './storage'

interface JobsContextValue {
  jobs: Job[]
  dispatch: Dispatch<JobsAction>
}

const JobsContext = createContext<JobsContextValue | null>(null)

export function JobsProvider({ children }: { children: ReactNode }) {
  const [jobs, dispatch] = useReducer(jobsReducer, [], loadJobs)

  // Runs every time `jobs` changes, so the browser always has the latest list.
  useEffect(() => {
    saveJobs(jobs)
  }, [jobs])

  return <JobsContext value={{ jobs, dispatch }}>{children}</JobsContext>
}

// Custom hook: components call useJobs() instead of passing props down.
export function useJobs() {
  const value = useContext(JobsContext)
  if (!value) throw new Error('useJobs must be used inside JobsProvider')
  return value
}
