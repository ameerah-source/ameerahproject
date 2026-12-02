import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Navbar } from './components/nav'
import Home from './pages/home'
import Products from './pages/products'
import Featured from './pages/featured'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/featured" element={<Featured />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
