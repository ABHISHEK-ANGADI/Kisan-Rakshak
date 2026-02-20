import { Link } from 'react-router-dom'
import { 
  Sprout, Shield, Clock, Users, ArrowRight, 
  Star, MapPin, Camera, IndianRupee,
  CheckCircle, Award, Leaf, Sun, Cloud, Wheat,
  FileText, Menu, X, Lock
} from 'lucide-react'
import { useState } from 'react'

// Import background image
import logoImage from '../assets/tractor-logo.png'

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const features = [
    {
      icon: Camera,
      title: 'Easy Reporting',
      description: 'Report crop damage in under 2 minutes with just a photo and GPS location',
      color: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      icon: MapPin,
      title: 'GPS Verified',
      description: 'Automatic location capture prevents fraud and speeds up verification',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description: 'End-to-end encrypted data with real-time status tracking',
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      icon: Clock,
      title: 'Fast Compensation',
      description: 'Get approval and compensation within days, not months',
      color: 'bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ]

  const stats = [
    { value: '10,000+', label: 'Farmers Registered', icon: Users },
    { value: '15,000+', label: 'Reports Filed', icon: FileText },
    { value: '₹2.5Cr+', label: 'Compensation Disbursed', icon: IndianRupee },
    { value: '24hrs', label: 'Average Response Time', icon: Clock }
  ]

  const steps = [
    {
      number: '1',
      title: 'Take Photo',
      description: 'Click a photo of the damaged crop using your phone',
      icon: Camera
    },
    {
      number: '2',
      title: 'Submit Report',
      description: 'Add details like crop type, area, and survey number',
      icon: FileText
    },
    {
      number: '3',
      title: 'Get Verified',
      description: 'Officer verifies using GPS and weather data',
      icon: Shield
    },
    {
      number: '4',
      title: 'Receive Compensation',
      description: 'Get money directly in your bank account',
      icon: IndianRupee
    }
  ]

  const testimonials = [
    {
      name: 'Ramesh B.',
      village: 'Haveri',
      image: '👨‍🌾',
      text: 'Got my compensation in just 3 days after the flood. Earlier it used to take months!',
      rating: 5
    },
    {
      name: 'Lakshmamma K.',
      village: 'Davanagere',
      image: '👩‍🌾',
      text: 'Very easy to use. Even I could report the damage without any help.',
      rating: 5
    },
    {
      name: 'Sharanappa M.',
      village: 'Ballari',
      image: '👨‍🌾',
      text: 'The GPS feature ensures no one can cheat the system. Very fair process.',
      rating: 5
    }
  ]

  const partners = [
    { name: 'Govt of Karnataka', icon: '🏛️' },
    { name: 'Ministry of Agriculture', icon: '🌾' },
    { name: 'NABARD', icon: '🏦' },
    { name: 'KVK', icon: '🌱' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
            {/* Logo Image - No background, just the image */}
            <img 
                src={logoImage} 
                alt="Krishi Rakshak Logo" 
                className="h-18 w-auto object-contain" // h-8 = 32px height, width auto
                onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/32?text=🌾';
                }}
            />
            
            {/* Brand Name */}
            <span className="text-xl font-bold text-primary group-hover:text-primary-dark transition-colors">
                Krishi Rakshak
            </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-primary transition-colors">Home</Link>
              <a href="#features" className="text-gray-700 hover:text-primary transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-primary transition-colors">How It Works</a>
              <a href="#contact" className="text-gray-700 hover:text-primary transition-colors">Contact</a>
            </div>

            {/* Auth Buttons - Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Admin Button - Opens separate admin app */}
              <a
                href="http://localhost:5175/admin/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-gray-600 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
              >
                <Lock size={16} />
                <span>Admin</span>
              </a>
              
              {/* Farmer Login */}
              <Link
                to="/login"
                className="text-primary border-2 border-primary px-4 py-2 rounded-lg hover:bg-primary/5 transition"
              >
                Farmer Login
              </Link>
              
              {/* Farmer Register */}
              <Link
                to="/register"
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition"
              >
                Register
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <Link 
                to="/" 
                className="block py-2 text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <a 
                href="#features" 
                className="block py-2 text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="block py-2 text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                How It Works
              </a>
              <a 
                href="#contact" 
                className="block py-2 text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              
              {/* Mobile Admin Link - Opens separate admin app */}
              <a
                href="http://localhost:5175/admin/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-2 text-gray-700 hover:text-primary border-t mt-2 pt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Lock size={16} />
                <span>Admin Login</span>
              </a>
              
              <div className="flex flex-col space-y-2 mt-4">
                <Link
                  to="/login"
                  className="text-center text-primary border-2 border-primary px-4 py-2 rounded-lg hover:bg-primary/5 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Farmer Login
                </Link>
                <Link
                  to="/register"
                  className="text-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register as Farmer
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center md:text-left">
              <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
               🍀 Welcome to Krishi Rakshak
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Crop Damage Reporting
                <span className="text-primary block mt-2">Made Simple & Fast</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
                India's first digital platform that helps farmers get compensation for crop damage within days, not months. Simple, transparent, and secure.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/register"
                  className="bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-dark transition transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                >
                  Register as Farmer
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/login"
                  className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
                >
                  Farmer Login
                </Link>
                {/* Admin Button in Hero - Optional */}
                <a
                  href="http://localhost:5175/admin/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 text-white px-6 py-4 rounded-xl font-semibold hover:bg-gray-900 transition flex items-center justify-center gap-2"
                >
                  <Lock size={18} />
                  Admin Portal
                </a>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center justify-center md:justify-start gap-4 mt-8">
                <div className="flex items-center gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-gray-600">Trusted by 10,000+ farmers</span>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative hidden md:block">
              <div className="relative bg-gradient-to-br from-primary/20 to-green-500/20 rounded-3xl p-8">
                <img 
                  src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600" 
                  alt="Farmer in field"
                  className="rounded-2xl shadow-2xl"
                />
                {/* Floating Cards */}
                <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-2">
                    <Camera className="text-primary" size={20} />
                    <span className="font-semibold">Upload Photo</span>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-green-600 text-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-2">
                    <IndianRupee size={20} />
                    <span className="font-semibold">Fast Compensation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-block p-3 bg-primary/10 rounded-full mb-3">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Krishi Rakshak?
            </h2>
            <p className="text-gray-600 text-lg">
              We're revolutionizing how farmers report crop damage and receive compensation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition group">
                  <div className={`${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={feature.iconColor} size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 text-lg">
              Get compensation in 4 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-primary/20"></div>
            
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative text-center">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 relative z-10">
                    {step.number}
                  </div>
                  <div className="bg-primary/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Farmers Say
            </h2>
            <p className="text-gray-600 text-lg">
              Real stories from farmers who got fast compensation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-3xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.village}</p>
                  </div>
                </div>
                <div className="flex gap-1 text-yellow-400 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-white py-16 border-y">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-600 mb-8">Trusted by</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center gap-2 text-2xl text-gray-400">
                <span>{partner.icon}</span>
                <span className="text-lg font-medium text-gray-600">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers who are getting faster compensation for crop damage
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-lg"
            >
              Register Now - It's Free
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              Login to Existing Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 text-2xl font-bold mb-4">
                <span>🌾</span>
                <span>Krishi Rakshak</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering farmers with fast and transparent crop damage compensation.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition">How It Works</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
                {/* Admin Link in Footer */}
                <li>
                  <a 
                    href="http://localhost:5175/admin/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition flex items-center gap-1"
                  >
                    <Lock size={14} />
                    Admin Login
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 1800-425-1234</li>
                <li>📧 support@krishirakshak.in</li>
                <li>🌐 www.krishirakshak.in</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition">📘</a>
                <a href="#" className="text-gray-400 hover:text-white transition">🐦</a>
                <a href="#" className="text-gray-400 hover:text-white transition">📷</a>
                <a href="#" className="text-gray-400 hover:text-white transition">📺</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 Krishi Rakshak. All rights reserved. | Government of Karnataka Initiative</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home