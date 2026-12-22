export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'] as const

// "Applied" | "Interview" | "Offer" | "Rejected"
export type Status = (typeof STATUSES)[number]

export interface Job {
  id: string
  company: string
  role: string
  link: string
  dateApplied: string // YYYY-MM-DD
  status: Status
}
