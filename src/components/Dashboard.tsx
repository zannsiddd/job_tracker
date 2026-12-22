import { useJobs } from '../context/JobsContext'
import { STATUSES } from '../types'

export default function Dashboard() {
  const { jobs } = useJobs()

  // Calculated from `jobs` on each render, so there is no second state to keep in sync.
  const stats = [
    { label: 'Total', count: jobs.length },
    ...STATUSES.map((status) => ({
      label: status,
      count: jobs.filter((job) => job.status === status).length,
    })),
  ]

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {stats.map(({ label, count }) => (
        <div
          key={label}
          className="rounded-lg bg-teal-900 px-4 py-3 text-white first:col-span-2 sm:first:col-span-1"
        >
          <dt className="text-sm text-teal-100">{label}</dt>
          <dd className="text-2xl font-bold">{count}</dd>
        </div>
      ))}
    </dl>
  )
}
