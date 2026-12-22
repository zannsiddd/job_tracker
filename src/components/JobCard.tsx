import { useJobs } from '../context/JobsContext'
import { STATUSES } from '../types'
import type { Job, Status } from '../types'

export default function JobCard({ job }: { job: Job }) {
  const { dispatch } = useJobs()

  return (
    <li className="rounded-lg bg-white p-3 shadow-sm">
      <p className="font-semibold break-words">{job.role}</p>
      <p className="text-stone-700 break-words">{job.company}</p>
      <p className="mt-1 text-sm text-stone-600">
        Applied {job.dateApplied}
        {job.link && (
          <>
            {' · '}
            <a href={job.link} target="_blank" rel="noreferrer" className="text-teal-800 underline">
              View post
            </a>
          </>
        )}
      </p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <select
          aria-label={`Status of ${job.role} at ${job.company}`}
          value={job.status}
          onChange={(e) => dispatch({ type: 'move', id: job.id, status: e.target.value as Status })}
          className="rounded border border-stone-300 bg-white px-2 py-1 text-sm"
        >
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
        <button
          type="button"
          aria-label={`Delete ${job.role} at ${job.company}`}
          onClick={() => dispatch({ type: 'delete', id: job.id })}
          className="text-sm text-red-700 hover:underline"
        >
          Delete
        </button>
      </div>
    </li>
  )
}
