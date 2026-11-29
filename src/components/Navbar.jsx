import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/features', 'Features'],
  ['/providers', 'Providers'], ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const item = ({ isActive }) =>
    `block px-3 py-2 ${isActive ? 'font-bold text-yellow-400' : 'hover:text-yellow-400'}`

  return (
    <header className="bg-black text-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold">ElectriCity</Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={open ? 'M5 5l16 16M21 5L5 21' : 'M3 7h20M3 13h20M3 19h20'} />
          </svg>
        </button>
        <ul className="hidden md:flex">
          {links.map(([to, label]) => (
            <li key={to}><NavLink to={to} className={item} end={to === '/'}>{label}</NavLink></li>
          ))}
        </ul>
      </nav>
      {open && (
        <ul className="px-4 pb-3 md:hidden">
          {links.map(([to, label]) => (
            <li key={to}><NavLink to={to} className={item} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink></li>
          ))}
        </ul>
      )}
    </header>
  )
}
