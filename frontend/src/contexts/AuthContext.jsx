import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token')
      if (token) {
        console.log('🔍 Checking authentication...')
        const response = await api.get('/auth/profile')
        setUser(response.data.data)
        console.log('✅ User authenticated:', response.data.data.email)
      } else {
        console.log('❌ No token found')
      }
    } catch (error) {
      console.error('❌ Auth check failed:', error.response?.data?.message || error.message)
      localStorage.removeItem('token')
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      console.log('🔐 Attempting login for:', email)
      const response = await api.post('/auth/login', { email, password })
      const { user, token } = response.data.data
      
      localStorage.setItem('token', token)
      setUser(user)
      
      console.log('✅ Login successful for:', user.email)
      toast.success(`Welcome back, ${user.firstName}!`)
      navigate('/')
      
      return { success: true }
    } catch (error) {
      console.error('❌ Login failed:', error.response?.data?.message || error.message)
      const message = error.response?.data?.message || 'Login failed. Please check your credentials.'
      toast.error(message)
      return { success: false, message }
    }
  }

  const register = async (userData) => {
    try {
      console.log('📝 Attempting registration for:', userData.email)
      const response = await api.post('/auth/register', userData)
      const { user, token } = response.data.data
      
      localStorage.setItem('token', token)
      setUser(user)
      
      console.log('✅ Registration successful for:', user.email)
      toast.success('Registration successful! Welcome to KhatraKicks!')
      navigate('/')
      
      return { success: true }
    } catch (error) {
      console.error('❌ Registration failed:', error.response?.data?.message || error.message)
      const message = error.response?.data?.message || 'Registration failed. Please try again.'
      toast.error(message)
      return { success: false, message }
    }
  }

  const logout = () => {
    console.log('👋 Logging out user:', user?.email)
    localStorage.removeItem('token')
    setUser(null)
    toast.success('Logged out successfully')
    navigate('/')
  }

  const updateProfile = async (profileData) => {
    try {
      console.log('📝 Updating profile for:', user?.email)
      const response = await api.put('/auth/profile', profileData)
      setUser(response.data.data)
      toast.success('Profile updated successfully')
      return { success: true }
    } catch (error) {
      console.error('❌ Profile update failed:', error.response?.data?.message || error.message)
      const message = error.response?.data?.message || 'Failed to update profile'
      toast.error(message)
      return { success: false, message }
    }
  }

  const changePassword = async (currentPassword, newPassword) => {
    try {
      console.log('🔐 Changing password for:', user?.email)
      await api.put('/auth/change-password', { currentPassword, newPassword })
      toast.success('Password changed successfully')
      return { success: true }
    } catch (error) {
      console.error('❌ Password change failed:', error.response?.data?.message || error.message)
      const message = error.response?.data?.message || 'Failed to change password'
      toast.error(message)
      return { success: false, message }
    }
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
} 