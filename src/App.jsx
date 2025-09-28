import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import ProjectCreator from './pages/ProjectCreator'
import MediaLibrary from './pages/MediaLibrary'
import Analytics from './pages/Analytics'
import { AuthContext } from './context/AuthContext'

function App() {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      <div className="min-h-screen bg-dark-bg">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<ProjectCreator />} />
          <Route path="/library" element={<MediaLibrary />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </AuthContext.Provider>
  )
}

export default App