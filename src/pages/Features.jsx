import BillCalculator from '../components/BillCalculator'

const features = [
  ['Compare providers', 'Search and sort generator providers by area, price and rating.'],
  ['Provider pages', 'See the plans, supply hours, phone number and reviews of each provider.'],
  ['Bill calculator', 'Estimate the monthly and yearly cost for any ampere plan.'],
]

export default function Features() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">Features</h1>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([t, d]) => (
          <div key={t} className="rounded border border-gray-300 border-t-4 border-t-yellow-400 p-4">
            <h2 className="font-bold">{t}</h2>
            <p className="mt-1 text-gray-600">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-10"><BillCalculator /></div>
    </div>
  )
}
