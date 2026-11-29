import { useState } from 'react'
import { providers } from '../data/providers'

export default function BillCalculator() {
  const [id, setId] = useState(providers[0].id)
  const [amps, setAmps] = useState(5)
  const p = providers.find((x) => x.id === Number(id))
  const monthly = p.pricePerAmp * amps

  return (
    <div className="rounded bg-gray-900 p-5 text-white">
      <h3 className="text-xl font-bold">Bill calculator</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">Provider
          <select className="mt-1 w-full rounded bg-white p-2 text-black" value={id} onChange={(e) => setId(e.target.value)}>
            {providers.map((x) => <option key={x.id} value={x.id}>{x.name} ({x.area})</option>)}
          </select>
        </label>
        <label className="block">Subscription: {amps} A
          <input type="range" min="5" max="30" step="5" value={amps}
            onChange={(e) => setAmps(Number(e.target.value))} className="mt-3 w-full" />
        </label>
      </div>
      <p className="mt-5">Monthly cost: <b className="text-yellow-400">${monthly.toFixed(2)}</b></p>
      <p>Yearly cost: <b className="text-yellow-400">${(monthly * 12).toFixed(2)}</b></p>
    </div>
  )
}
