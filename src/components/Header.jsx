import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, Play, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from './ui/Button'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isAuthenticated, user, login, logout } = useAuth()
  const navigate = useNavigate()

  const handleAuth = () => {
    if (isAuthenticated) {
      logout()
      navigate('/')
    } else {
      // Simulate login
      login({ 
        id: 1, 
        email: 'user@example.com', 
        name: 'John Doe', 
        subscriptionTier: 'Pro' 
      })
      navigate('/dashboard')
    }
  }

  const navigation = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'About', href: '#about' },
  ]

  const userNavigation = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Create Video', href: '/create' },
    { name: 'Media Library', href: '/library' },
    { name: 'Analytics', href: '/analytics' },
  ]

  return (
    <header className="bg-dark-bg/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Play className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-dark-text-primary">AutoVideo Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {isAuthenticated ? (
              userNavigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-dark-text-secondary hover:text-dark-text-primary transition-colors"
                >
                  {item.name}
                </Link>
              ))
            ) : (
              navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-dark-text-secondary hover:text-dark-text-primary transition-colors"
                >
                  {item.name}
                </a>
              ))
            )}
          </nav>

          {/* Auth Button */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated && (
              <span className="text-sm text-dark-text-secondary">
                Welcome, {user?.name}
              </span>
            )}
            <Button onClick={handleAuth} variant={isAuthenticated ? 'secondary' : 'primary'}>
              {isAuthenticated ? (
                'Sign Out'
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </>
              )}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-dark-text-secondary hover:text-dark-text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="space-y-4">
              {(isAuthenticated ? userNavigation : navigation).map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block text-dark-text-secondary hover:text-dark-text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button 
                onClick={() => {
                  handleAuth()
                  setIsMenuOpen(false)
                }} 
                variant={isAuthenticated ? 'secondary' : 'primary'}
                className="w-full"
              >
                {isAuthenticated ? 'Sign Out' : 'Sign In'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header