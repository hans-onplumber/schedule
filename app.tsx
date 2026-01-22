'use client'

import { useState, useEffect } from 'react'
import { v4 as uuid } from 'uuid'

type Customer = {
  id: string
  name: string
  phone: string
  address: string
  notes: string
}

type Job = {
  id: string
  customerId: string
  date: string
  time: string
}

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [jobs, setJobs] = useState<Job[]>([])

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')

  const [jobCustomer, setJobCustomer] = useState('')
  const [jobDate, setJobDate] = useState('')
  const [jobTime, setJobTime] = useState('')

  useEffect(() => {
    const storedCustomers = localStorage.getItem('customers')
    const storedJobs = localStorage.getItem('jobs')
    if (storedCustomers) setCustomers(JSON.parse(storedCustomers))
    if (storedJobs) setJobs(JSON.parse(storedJobs))
  }, [])

  useEffect(() => {
    localStorage.setItem('customers', JSON.stringify(customers))
  }, [customers])

  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs))
  }, [jobs])

  const addCustomer = () => {
    if (!name) return
    setCustomers([...customers, { id: uuid(), name, phone, address, notes }])
    setName('')
    setPhone('')
    setAddress('')
    setNotes('')
  }

  const addJob = () => {
    if (!jobCustomer || !jobDate || !jobTime) return
    setJobs([...jobs, { id: uuid(), customerId: jobCustomer, date: jobDate, time: jobTime }])
  }

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Plumbing CRM & Scheduler</h1>

      {/* CUSTOMER FORM */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2">Add Customer</h2>
        <div className="grid grid-cols-2 gap-2">
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="border p-2" />
          <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} className="border p-2" />
          <input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} className="border p-2 col-span-2" />
          <textarea placeholder="Notes" value={notes} onChange={e => setNotes(e.target.value)} className="border p-2 col-span-2" />
        </div>
        <button onClick={addCustomer} className="mt-2 bg-blue-600 text-white px-4 py-2">
          Add Customer
        </button>
      </section>

      {/* JOB FORM */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2">Schedule Job</h2>
        <div className="grid grid-cols-3 gap-2">
          <select onChange={e => setJobCustomer(e.target.value)} className="border p-2">
            <option value="">Select Customer</option>
            {customers.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input type="date" onChange={e => setJobDate(e.target.value)} className="border p-2" />
          <input type="time" onChange={e => setJobTime(e.target.value)} className="border p-2" />
        </div>
        <button onClick={addJob} className="mt-2 bg-green-600 text-white px-4 py-2">
          Schedule Job
        </button>
      </section>

      {/* DASHBOARD */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Scheduled Jobs</h2>
        <ul className="space-y-2">
          {jobs.map(job => {
            const customer = customers.find(c => c.id === job.customerId)
            return (
              <li key={job.id} className="border p-2">
                <strong>{customer?.name}</strong> — {job.date} @ {job.time}
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
