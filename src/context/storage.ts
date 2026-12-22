import type { Job } from '../types'

const KEY = 'job-tracker:jobs'

export function loadJobs(): Job[] {
  try {
    const saved = localStorage.getItem(KEY)
    const parsed: unknown = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? (parsed as Job[]) : []
  } catch {
    return [] // storage blocked or data damaged: start empty instead of crashing
  }
}

export function saveJobs(jobs: Job[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(jobs))
  } catch {
    // storage blocked or full: the app still works until the page is closed
  }
}
