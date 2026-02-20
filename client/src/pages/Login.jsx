import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { farmerLogin } from '../services/api'
import { saveFarmerData } from '../utils/storage'
import toast from 'react-hot-toast'
import { Loader } from 'lucide-react'

// Import background image
import logoImage from '../assets/tractor-logo.png'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    mobile: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await farmerLogin(formData)
      if (response.data.success) {
        saveFarmerData(response.data.data)
        toast.success('Login successful!')
        navigate('/dashboard')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-3  rounded-full mb-4">
            <img src={logoImage} alt="Logo" className="w-25 h-25 object-contain" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Welcome Back!
          </h2>
          <p className="text-sm text-gray-600">
            Login to your Krishi Rakshak account
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white py-8 px-6 shadow-2xl rounded-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Mobile Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition duration-200"
                  pattern="[6-9]\d{9}"
                  maxLength="10"
                  required
                />
                <span className="absolute right-3 top-3 text-sm text-gray-400">
                  📱
                </span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Enter 10-digit Indian mobile number
              </p>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition duration-200"
                  required
                />
                <span className="absolute right-3 top-3 text-sm text-gray-400">
                  🔒
                </span>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-primary hover:text-primary-dark">
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader className="animate-spin" size={18} />
                  <span>Logging in...</span>
                </>
              ) : (
                <span>Login to Dashboard</span>
              )}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-primary hover:text-primary-dark hover:underline">
                Register here
              </Link>
            </p>
          </div>

         
        </div>

        {/* Footer */}
        <p className="mt-4 text-center text-xs text-gray-500">
          © 2026 Krishi Rakshak. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Login