import { Link, useParams } from 'react-router-dom'
import { providers } from '../data/providers'

export default function ProviderDetails() {
  const { id } = useParams()
  const p = providers.find((x) => x.id === Number(id))

  if (!p) return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Provider not found</h1>
      <Link to="/providers" className="mt-6 inline-block rounded bg-yellow-400 px-4 py-2 font-semibold text-black">Back to providers</Link>
    </div>
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link to="/providers" className="font-semibold text-black underline">← All providers</Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">{p.name}</h1>
        <span className="font-bold">Rating: {p.rating} / 5</span>
      </div>
      <p className="mt-1 text-neutral-600">{p.area} · {p.hours} · {p.phone}</p>
      <p className="mt-4 text-lg">{p.about}</p>

      <h2 className="mt-8 text-xl font-bold">Plans</h2>
      <div className="mt-4 overflow-x-auto border border-gray-300">
        <table className="w-full text-left">
          <thead className="bg-black text-white">
            <tr><th className="p-3">Amps</th><th className="p-3">Monthly</th><th className="p-3">Yearly</th></tr>
          </thead>
          <tbody>
            {p.amps.map((a) => (
              <tr key={a} className="border-t border-neutral-200">
                <td className="p-3 font-semibold">{a} A</td>
                <td className="p-3">${(a * p.pricePerAmp).toFixed(2)}</td>
                <td className="p-3">${(a * p.pricePerAmp * 12).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-xl font-bold">Reviews</h2>
      <div className="mt-4 space-y-4">
        {p.reviews.map((r, i) => (
          <div key={i} className="border border-gray-300 p-4">
            <p className="font-bold">{r.user} ({r.stars}/5)</p>
            <p className="mt-1 text-neutral-700">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
