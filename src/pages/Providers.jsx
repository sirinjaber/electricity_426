import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { areas, providers } from '../data/providers'
import ProviderCard from '../components/ProviderCard'

export default function Providers() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [area, setArea] = useState(params.get('area') || '')
  const [sort, setSort] = useState('rating')

  const list = providers
    .filter((p) => (!area || p.area === area) && p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'price' ? a.pricePerAmp - b.pricePerAmp : b.rating - a.rating))

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">Generator providers</h1>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <input className="rounded border border-gray-300 bg-white p-2" placeholder="Search by name" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="rounded border border-gray-300 bg-white p-2" value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">All areas</option>
          {areas.map((a) => <option key={a}>{a}</option>)}
        </select>
        <select className="rounded border border-gray-300 bg-white p-2" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="rating">Sort: highest rated</option>
          <option value="price">Sort: lowest price</option>
        </select>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <ProviderCard key={p.id} p={p} />)}
      </div>
      {list.length === 0 && <p className="mt-8 text-neutral-600">No providers match your search.</p>}
    </div>
  )
}
