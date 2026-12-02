import React from 'react'

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition duration-300 group">
      <div className="relative h-48 sm:h-52 bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {product.featured && (
          <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1.5 rounded-full">
            Featured
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
          {product.category}
        </p>

        <h2 className="text-base font-semibold text-gray-900 mb-3">
          {product.name}
        </h2>

        <div className="flex items-center justify-between gap-2">
          <p className="text-lg font-bold text-gray-950">
            ₦{product.price.toLocaleString()}
          </p>

          <button className="bg-gray-950 text-white text-xs px-4 py-2.5 rounded-lg hover:bg-gray-700 transition">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
