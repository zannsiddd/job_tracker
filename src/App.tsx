import { useState } from 'react'
import Dashboard from './components/Dashboard'
import JobBoard from './components/JobBoard'
import JobForm from './components/JobForm'

export default function App() {
  const [search, setSearch] = useState('')

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <header>
          <h1 className="text-3xl font-bold">Job Tracker</h1>
          <p className="mt-1 text-stone-600">Every application, and where it stands.</p>
        </header>

        <Dashboard />
        <JobForm />

        <input
          type="search"
          aria-label="Search jobs"
          placeholder="Search by company or role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
        />

        <JobBoard search={search} />
      </main>
    </div>
  )
}
