import React from 'react'
import { products } from '../data/products'
import ProductCard from '../components/productcard'

const Products = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-950 mb-4">
            Our Products
          </h1>

          <p className="text-gray-500">
            Explore our complete collection of quality products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Products
