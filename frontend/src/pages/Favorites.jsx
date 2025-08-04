import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaShoppingCart, FaStar } from 'react-icons/fa'
import api from '../services/api'
import { formatPrice } from '../utils/currency'

const Favorites = () => {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFavorites()
  }, [])

  const fetchFavorites = async () => {
    try {
      setLoading(true)
      const response = await api.get('/favorites')
      setFavorites(response.data.data)
    } catch (error) {
      console.error('Failed to fetch favorites:', error)
    } finally {
      setLoading(false)
    }
  }

  const removeFromFavorites = async (productId) => {
    try {
      await api.delete(`/favorites/${productId}`)
      setFavorites(favorites.filter(fav => fav.productId !== productId))
    } catch (error) {
      console.error('Failed to remove from favorites:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Favorites</h1>
          <p className="text-gray-600">Your saved products</p>
        </div>

        {favorites.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-gray-400 text-6xl mb-4">❤️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No favorites yet</h2>
            <p className="text-gray-600 mb-6">Start adding products to your favorites to see them here.</p>
            <Link to="/products" className="btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((favorite) => (
              <div key={favorite.id} className="product-card">
                <div className="relative">
                  <img
                    src={favorite.product?.images[0] || 'https://via.placeholder.com/300x300'}
                    alt={favorite.product?.name}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 right-2">
                    <button
                      onClick={() => removeFromFavorites(favorite.productId)}
                      className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                    >
                      <FaHeart className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                  {favorite.product?.originalPrice && favorite.product.originalPrice > favorite.product.price && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      {Math.round(((favorite.product.originalPrice - favorite.product.price) / favorite.product.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{favorite.product?.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{favorite.product?.brand}</p>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      <FaStar className="w-4 h-4 text-yellow-400" />
                      <span className="ml-1 text-sm text-gray-600">{favorite.product?.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500 ml-2">({favorite.product?.reviewCount})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-lg text-gray-900">{formatPrice(favorite.product?.price)}</span>
                      {favorite.product?.originalPrice && favorite.product.originalPrice > favorite.product.price && (
                        <span className="text-gray-500 line-through ml-2">{formatPrice(favorite.product.originalPrice)}</span>
                      )}
                    </div>
                    <Link
                      to={`/products/${favorite.productId}`}
                      className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors"
                    >
                      <FaShoppingCart className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Favorites 