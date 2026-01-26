import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
        <div className="flex justify-between items-center py-6 px-10 bg-[--var(--c1)]">
        <h2 className="font-bold text-2xl">MediaSearch</h2>
        <div className="flex gap-6 text-xl items-center">
          <Link to="/" className="text-base font-medium active:scale-95 bg-[--var(--c4)] rounded px-4 py-2 text-[--var(c1)]">Search</Link>
          <Link to="/collection" className="text-base font-medium active:scale-95 bg-[--var(--c4)] rounded px-4 py-2 text-[--var(c1)]">Collection</Link>
        </div>
      </div>
  )
}

export default Navbar
