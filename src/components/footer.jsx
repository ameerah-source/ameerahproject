import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white py-10 px-6">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            Shop<span className="text-blue-400">Zone</span>
          </h2>

          <p className="text-gray-300 leading-7">
            Discover quality products at affordable prices.
            Your satisfaction is our priority.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>

          <div className="flex flex-col gap-3 text-gray-300">
            <Link to="/" className="hover:text-blue-400">Home</Link>
            <Link to="/products" className="hover:text-blue-400">Products</Link>
            <Link to="/featured" className="hover:text-blue-400">Featured</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>

          <p className="text-gray-300 mb-2">Email: info@shopzone.com</p>
          <p className="text-gray-300">Phone: +234 800 000 0000</p>
        </div>

      </div>

      <div className="border-t border-blue-800 mt-10 pt-6 text-center text-gray-400">
        © 2026 ShopZone. All rights reserved.
      </div>

    </footer>
  )
}

export { Footer }
