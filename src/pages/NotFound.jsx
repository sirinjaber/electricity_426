import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="px-4 py-20 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2">Page not found.</p>
      <Link to="/" className="mt-4 inline-block font-semibold text-black underline">Back to home</Link>
    </div>
  )
}
