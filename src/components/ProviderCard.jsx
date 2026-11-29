import { Link } from 'react-router-dom'

export default function ProviderCard({ p }) {
  return (
    <div className="rounded border border-gray-300 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-bold">{p.name}</h3>
      <p className="text-gray-600">{p.area} | {p.hours}</p>
      <p className="mt-2">Rating: {p.rating} / 5</p>
      <p>Price: ${p.pricePerAmp} per amp / month</p>
      <Link to={`/providers/${p.id}`}
        className="mt-3 inline-block rounded bg-yellow-400 px-3 py-1.5 font-semibold text-black hover:bg-yellow-500">
        View details
      </Link>
    </div>
  )
}
