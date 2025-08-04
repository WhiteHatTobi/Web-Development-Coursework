import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { formatPrice } from '../utils/currency'
import logo from '../assets/logo.png';
import { FaBolt, FaCheckCircle, FaTruck } from 'react-icons/fa';

const COLORS = {
  background: '#F9F7F7',
  section: '#DBE2EF',
  accent: '#3674B5', // Modern blue for buttons and highlights
  heading: '#22223B',
  text: '#4A4E69',
};

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get('/products/featured')
      setFeaturedProducts(response.data.data)
    } catch (error) {
      console.error('Failed to fetch featured products:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ background: COLORS.background }} className="min-h-screen">
      {/* Hero Section */}
      <section style={{ background: COLORS.background }} className="py-20 border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 text-center flex flex-col items-center">
          <img src={logo} alt="KhatraKicks Logo" className="mx-auto w-32 h-32 object-contain mb-8 drop-shadow-lg rounded-full border-4 border-white shadow" />
          <h1 style={{ color: COLORS.heading }} className="text-5xl font-extrabold mb-4 tracking-tight leading-tight">KhatraKicks</h1>
          <p className="text-xl mb-10 max-w-xl" style={{ color: COLORS.text }}>Minimal. Modern. Authentic. Discover the best in sneakers, curated for you.</p>
          <Link to="/products" style={{ background: COLORS.accent, color: '#fff' }} className="inline-block px-10 py-4 rounded-lg font-semibold text-lg shadow-md hover:scale-105 hover:bg-[#4891D9] transition-all duration-200">Shop Now</Link>
        </div>
      </section>

      {/* Why KhatraKicks Section */}
      <section style={{ background: COLORS.section }} className="py-12">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <FaBolt size={36} style={{ color: COLORS.accent }} className="mb-3" />
            <h3 style={{ color: COLORS.heading }} className="font-bold text-lg mb-2">Curated Drops</h3>
            <p style={{ color: COLORS.text }}>Handpicked, limited-edition sneakers you won't find anywhere else.</p>
          </div>
          <div className="flex flex-col items-center">
            <FaCheckCircle size={36} style={{ color: COLORS.accent }} className="mb-3" />
            <h3 style={{ color: COLORS.heading }} className="font-bold text-lg mb-2">100% Authentic</h3>
            <p style={{ color: COLORS.text }}>Every pair is verified for authenticity by our experts.</p>
          </div>
          <div className="flex flex-col items-center">
            <FaTruck size={36} style={{ color: COLORS.accent }} className="mb-3" />
            <h3 style={{ color: COLORS.heading }} className="font-bold text-lg mb-2">Fast Delivery</h3>
            <p style={{ color: COLORS.text }}>Get your kicks delivered quickly and securely, every time.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 style={{ color: COLORS.heading }} className="text-3xl font-bold mb-10 text-center tracking-tight">Featured Products</h2>
          {loading ? (
            <div className="flex justify-center items-center h-32 text-lg" style={{ color: COLORS.text }}>Loading...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
              {featuredProducts.map(product => (
                <Link to={`/products/${product.id}`} key={product.id} style={{ background: COLORS.section }} className="rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-200 p-6 flex flex-col items-center group border border-gray-100 hover:border-[#3674B5]">
                  <img src={product.images[0]} alt={product.name} className="w-40 h-40 object-contain mb-4 rounded-xl group-hover:scale-105 transition-transform duration-200 shadow" />
                  <h3 style={{ color: COLORS.heading }} className="text-lg font-bold mb-2 text-center group-hover:text-[#3674B5] transition-colors duration-200">{product.name}</h3>
                  <p style={{ color: COLORS.text }} className="font-medium mb-2">{formatPrice(product.price)}</p>
                  <button style={{ background: COLORS.accent, color: '#fff' }} className="mt-auto px-5 py-2 rounded-lg font-semibold hover:bg-[#4891D9] transition-colors duration-200 shadow-sm">View</button>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: COLORS.section }} className="py-6 mt-8 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-500">
          <span style={{ color: COLORS.accent, fontWeight: 700 }}>KhatraKicks</span> &copy; {new Date().getFullYear()} &mdash; All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Home 