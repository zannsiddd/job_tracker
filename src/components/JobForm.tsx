import { useState } from 'react'
import type { FormEvent } from 'react'
import { useJobs } from '../context/JobsContext'

function today() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

const emptyForm = () => ({ company: '', role: '', link: '', dateApplied: today() })

const inputStyle = 'mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2'

export default function JobForm() {
  const { dispatch } = useJobs()
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  function update(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value })
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault() // stop the browser from reloading the page
    const company = form.company.trim()
    const role = form.role.trim()
    const link = form.link.trim()

    if (!company || !role) {
      setError('Enter both the company and the role.')
      return
    }
    if (link && !/^https?:\/\//i.test(link)) {
      setError('The link must start with http:// or https://')
      return
    }

    dispatch({
      type: 'add',
      job: {
        id: crypto.randomUUID(),
        company,
        role,
        link,
        dateApplied: form.dateApplied || today(),
        status: 'Applied',
      },
    })
    setForm(emptyForm())
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-lg border border-stone-300 p-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-medium">
          Company
          <input className={inputStyle} value={form.company} onChange={(e) => update('company', e.target.value)} />
        </label>
        <label className="text-sm font-medium">
          Role
          <input className={inputStyle} value={form.role} onChange={(e) => update('role', e.target.value)} />
        </label>
        <label className="text-sm font-medium">
          Job link (optional)
          <input type="url" className={inputStyle} value={form.link} onChange={(e) => update('link', e.target.value)} />
        </label>
        <label className="text-sm font-medium">
          Date applied
          <input type="date" className={inputStyle} value={form.dateApplied} onChange={(e) => update('dateApplied', e.target.value)} />
        </label>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      <button type="submit" className="mt-4 rounded-lg bg-teal-800 px-4 py-2 font-medium text-white hover:bg-teal-900">
        Add job
      </button>
    </form>
  )
}
