import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { areas, providers } from '../data/providers'
import ProviderCard from '../components/ProviderCard'

export default function Home() {
  const [area, setArea] = useState('')
  const navigate = useNavigate()
  const top = [...providers].sort((a, b) => b.rating - a.rating).slice(0, 3)

  const search = (e) => {
    e.preventDefault()
    navigate(area ? `/providers?area=${area}` : '/providers')
  }

  return (
    <>
      <section className="bg-yellow-400 py-14">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">Compare Generator Providers in Lebanon</h1>
          <p className="mx-auto mt-3 max-w-2xl text-gray-800">
            Find a generator provider in your area, compare the prices and estimate your monthly electricity bill.
          </p>
          <form onSubmit={search} className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
            <select className="w-full rounded border border-gray-300 bg-white p-2" value={area} onChange={(e) => setArea(e.target.value)}>
              <option value="">All areas</option>
              {areas.map((a) => <option key={a}>{a}</option>)}
            </select>
            <button className="rounded bg-black px-4 py-2 font-semibold text-white hover:bg-gray-800" type="submit">Search</button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-bold">Top rated providers</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((p) => <ProviderCard key={p.id} p={p} />)}
        </div>
        <p className="mt-5"><Link to="/providers" className="font-semibold text-black underline">See all providers</Link></p>
      </section>

      <section className="bg-gray-100 py-10 text-center">
        <h2 className="text-2xl font-bold">How much will you pay?</h2>
        <p className="mt-2 text-gray-600">Use the calculator to estimate your monthly and yearly cost.</p>
        <Link to="/features" className="mt-4 inline-block rounded bg-yellow-400 px-4 py-2 font-semibold text-black hover:bg-yellow-500">Open calculator</Link>
      </section>
    </>
  )
}
