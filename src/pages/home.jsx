import React from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/productcard'

const Home = () => {
  const featuredProducts = products.filter(
    (item) => item.featured === true
  )

  return (
    <div className="bg-[#faf9f6] min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-10 pb-16">
        <div className="bg-[#eeeae2] rounded-3xl overflow-hidden grid md:grid-cols-2 items-center">
          <div className="px-8 md:px-14 py-14 md:py-20">
            <span className="text-xs font-bold tracking-[3px] text-gray-500 uppercase">
              Welcome to ShopZone
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-950 leading-tight mt-5">
              Find Your
              <span className="block text-[#a47b50]">
                Perfect Style.
              </span>
            </h1>

            <p className="text-gray-600 mt-6 leading-7 max-w-md">
              Discover a carefully selected collection of quality
              products designed to make your everyday life better.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/products"
                className="bg-gray-950 text-white px-7 py-4 rounded-full font-semibold hover:bg-gray-700 transition"
              >
                Explore Collection →
              </Link>

              <Link
                to="/featured"
                className="border border-gray-400 text-gray-900 px-7 py-4 rounded-full font-semibold hover:bg-white transition"
              >
                Featured Items
              </Link>
            </div>

            <div className="flex gap-8 mt-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-950">06+</h3>
                <p className="text-xs text-gray-500 mt-1">Products</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-950">04</h3>
                <p className="text-xs text-gray-500 mt-1">Categories</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-950">100%</h3>
                <p className="text-xs text-gray-500 mt-1">Quality Focus</p>
              </div>
            </div>
          </div>

          <div className="h-92 md:h-96 p-5 md:p-8">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
              alt="ShopZone collection"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-xs text-[#a47b50] font-bold tracking-[3px] uppercase">
              Browse Collections
            </p>

            <h2 className="text-3xl font-bold text-gray-950 mt-2">
              Shop by Category
            </h2>
          </div>

          <Link
            to="/products"
            className="text-sm font-semibold text-gray-700 hover:text-[#a47b50]"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Shoes', icon: '👟' },
            { name: 'Bags', icon: '🎒' },
            { name: 'Accessories', icon: '⌚' },
            { name: 'Electronics', icon: '🎧' }
          ].map((category) => (
            <Link
              to="/products"
              key={category.name}
              className="bg-white border border-gray-100 rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <span className="text-3xl">{category.icon}</span>

              <div>
                <h3 className="font-bold text-gray-900">{category.name}</h3>
                <p className="text-xs text-gray-400 mt-1">Explore collection</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-xs text-[#a47b50] font-bold tracking-[3px] uppercase">
              Handpicked For You
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-950 mt-2">
              Featured Products
            </h2>

            <p className="text-gray-500 mt-3">
              Discover some of our favourite picks.
            </p>
          </div>

          <Link
            to="/featured"
            className="hidden sm:block text-sm font-semibold text-gray-800 hover:text-[#a47b50]"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20">
        <div className="bg-gray-950 rounded-3xl px-8 md:px-16 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[#c5a477] text-xs font-bold tracking-[3px] uppercase">
              Shop Better. Live Better.
            </p>

            <h2 className="text-white text-3xl md:text-4xl font-bold mt-4 max-w-lg">
              Everything You Need, All in One Place.
            </h2>

            <p className="text-gray-400 mt-4">
              Find your next favourite product at ShopZone.
            </p>
          </div>

          <Link
            to="/products"
            className="bg-white text-gray-950 px-8 py-4 rounded-full font-bold hover:bg-[#c5a477] transition whitespace-nowrap"
          >
            Start Shopping →
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
