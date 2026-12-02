import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {

  const linkStyle = ({ isActive }) =>
    `text-sm font-medium transition duration-300 ${
      isActive
        ? 'text-[#a47b50]'
        : 'text-gray-600 hover:text-[#a47b50]'
    }`

  return (
    <nav className="sticky top-0 z-50 bg-[#faf9f6]/95 backdrop-blur-md border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-1">
            <span className="text-2xl font-extrabold tracking-tight text-gray-950">
              SHOP
            </span>

            <span className="text-2xl font-extrabold tracking-tight text-[#a47b50]">
              ZONE.
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">

            <NavLink to="/" end className={linkStyle}>
              Home
            </NavLink>

            <NavLink to="/products" className={linkStyle}>
              Products
            </NavLink>

            <NavLink to="/featured" className={linkStyle}>
              Featured
            </NavLink>

          </div>

          {/* Shopping Button */}
          <Link
            to="/products"
            className="flex items-center gap-3 bg-gray-950 text-white px-5 py-3 rounded-full hover:bg-[#a47b50] transition duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 7h12l1 14H5L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>

            <span className="text-sm font-semibold">
              Shop Now
            </span>
          </Link>

        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-center gap-8 pb-4">

          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/products" className={linkStyle}>
            Products
          </NavLink>

          <NavLink to="/featured" className={linkStyle}>
            Featured
          </NavLink>

        </div>

      </div>
    </nav>
  )
}

export { Navbar }
