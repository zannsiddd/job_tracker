import { useJobs } from '../context/JobsContext'
import { STATUSES } from '../types'
import JobCard from './JobCard'

export default function JobBoard({ search }: { search: string }) {
  const { jobs } = useJobs()
  const query = search.trim().toLowerCase()

  const visible = jobs.filter((job) =>
    `${job.company} ${job.role}`.toLowerCase().includes(query),
  )

  if (jobs.length === 0) {
    return <p className="py-10 text-center text-stone-600">No jobs yet. Add your first application above.</p>
  }
  if (visible.length === 0) {
    return <p className="py-10 text-center text-stone-600">No jobs match “{search}”.</p>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {STATUSES.map((status) => {
        const inColumn = visible.filter((job) => job.status === status)
        return (
          <section key={status} className="rounded-lg bg-stone-200 p-3">
            <h2 className="mb-3 font-semibold">
              {status} <span className="font-normal text-stone-600">{inColumn.length}</span>
            </h2>
            <ul className="space-y-3">
              {inColumn.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
