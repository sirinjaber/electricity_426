import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please enter a valid email.'
    if (form.message.trim().length < 10) err.message = 'Message must be at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length === 0) { setSent(true); setForm({ name: '', email: '', message: '' }) }
  }

  const field = (name, label, props = {}) => (
    <label className="block">
      <span className="font-semibold">{label}</span>
      {props.rows
        ? <textarea name={name} value={form[name]} onChange={change} className="mt-1 w-full rounded border border-gray-300 p-2" {...props} />
        : <input name={name} value={form[name]} onChange={change} className="mt-1 w-full rounded border border-gray-300 p-2" {...props} />}
      {errors[name] && <span className="text-sm text-red-600">{errors[name]}</span>}
    </label>
  )

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-3xl font-bold">Contact us</h1>
      <p className="mt-2 text-neutral-600">Do you have a question, a suggestion or a wrong price to report? Send us a message.</p>
      {sent && <p className="mt-6 rounded bg-yellow-100 p-3 text-black">Your message was sent.</p>}
      <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
        {field('name', 'Name')}
        {field('email', 'Email', { type: 'email' })}
        {field('message', 'Message', { rows: 5 })}
        <button className="rounded bg-yellow-400 px-4 py-2 font-semibold text-black hover:bg-yellow-500" type="submit">Send message</button>
      </form>
    </div>
  )
}
