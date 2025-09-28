import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  Play, 
  BarChart3, 
  Video, 
  Image, 
  Clock, 
  Eye, 
  Heart,
  Share2,
  Settings,
  TrendingUp,
  Users
} from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [stats, setStats] = useState({
    totalVideos: 0,
    totalViews: 0,
    totalEngagement: 0,
    conversionRate: 0
  })

  useEffect(() => {
    // Simulate loading projects
    setProjects([
      {
        id: 1,
        name: 'Product Demo Video',
        thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
        duration: '2:30',
        status: 'published',
        views: 1250,
        likes: 89,
        createdAt: '2024-01-15'
      },
      {
        id: 2,
        name: 'Tutorial: Getting Started',
        thumbnail: 'https://images.unsplash.com/photo-1596974890143-ee2732c6e2ae?w=300&h=200&fit=crop',
        duration: '5:45',
        status: 'draft',
        views: 0,
        likes: 0,
        createdAt: '2024-01-14'
      },
      {
        id: 3,
        name: 'Brand Story Video',
        thumbnail: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=300&h=200&fit=crop',
        duration: '3:15',
        status: 'rendering',
        views: 890,
        likes: 67,
        createdAt: '2024-01-13'
      }
    ])

    setStats({
      totalVideos: 12,
      totalViews: 15420,
      totalEngagement: 8.5,
      conversionRate: 3.2
    })
  }, [])

  const recentActivities = [
    { action: 'Video published', item: 'Product Demo Video', time: '2 hours ago' },
    { action: 'New project created', item: 'Tutorial Series', time: '1 day ago' },
    { action: 'Analytics milestone', item: '10K total views reached', time: '2 days ago' },
    { action: 'Template used', item: 'Modern Slideshow', time: '3 days ago' }
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-dark-text-secondary">
            Here's what's happening with your videos today.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Link to="/create">
            <Card className="text-center hover:bg-dark-surface/80 transition-colors cursor-pointer">
              <Plus className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-dark-text-primary">Create Video</h3>
              <p className="text-sm text-dark-text-secondary">Start a new project</p>
            </Card>
          </Link>
          
          <Link to="/library">
            <Card className="text-center hover:bg-dark-surface/80 transition-colors cursor-pointer">
              <Image className="w-8 h-8 text-accent mx-auto mb-2" />
              <h3 className="font-semibold text-dark-text-primary">Media Library</h3>
              <p className="text-sm text-dark-text-secondary">Browse assets</p>
            </Card>
          </Link>
          
          <Link to="/analytics">
            <Card className="text-center hover:bg-dark-surface/80 transition-colors cursor-pointer">
              <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <h3 className="font-semibold text-dark-text-primary">Analytics</h3>
              <p className="text-sm text-dark-text-secondary">View performance</p>
            </Card>
          </Link>
          
          <Card className="text-center hover:bg-dark-surface/80 transition-colors cursor-pointer">
            <Settings className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <h3 className="font-semibold text-dark-text-primary">Settings</h3>
            <p className="text-sm text-dark-text-secondary">Account & billing</p>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text-secondary text-sm">Total Videos</p>
                <p className="text-2xl font-bold text-dark-text-primary">{stats.totalVideos}</p>
              </div>
              <Video className="w-8 h-8 text-primary" />
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text-secondary text-sm">Total Views</p>
                <p className="text-2xl font-bold text-dark-text-primary">{stats.totalViews.toLocaleString()}</p>
              </div>
              <Eye className="w-8 h-8 text-accent" />
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text-secondary text-sm">Engagement Rate</p>
                <p className="text-2xl font-bold text-dark-text-primary">{stats.totalEngagement}%</p>
              </div>
              <Heart className="w-8 h-8 text-red-500" />
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text-secondary text-sm">Conversion Rate</p>
                <p className="text-2xl font-bold text-dark-text-primary">{stats.conversionRate}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-text-primary">Recent Projects</h2>
              <Link to="/create">
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </Link>
            </div>
            
            <div className="space-y-4">
              {projects.map((project) => (
                <Card key={project.id}>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={project.thumbnail}
                        alt={project.name}
                        className="w-20 h-12 rounded object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-dark-text-primary">{project.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {project.duration}
                        </span>
                        <span className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {project.views}
                        </span>
                        <span className="flex items-center">
                          <Heart className="w-4 h-4 mr-1" />
                          {project.likes}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        project.status === 'published' ? 'bg-green-100 text-green-800' :
                        project.status === 'rendering' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {project.status}
                      </span>
                      <Button size="sm" variant="outline">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div>
            <h2 className="text-xl font-semibold text-dark-text-primary mb-6">Recent Activity</h2>
            <Card>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <div>
                      <p className="text-sm text-dark-text-primary">
                        <span className="font-medium">{activity.action}</span>
                        {' '}
                        <span className="text-dark-text-secondary">{activity.item}</span>
                      </p>
                      <p className="text-xs text-dark-text-secondary">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Subscription Info */}
            <Card className="mt-6">
              <h3 className="font-semibold text-dark-text-primary mb-4">Your Plan</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-dark-text-secondary">Current Plan</span>
                  <span className="font-medium text-dark-text-primary">{user?.subscriptionTier}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-dark-text-secondary">Videos This Month</span>
                  <span className="font-medium text-dark-text-primary">12 / 50</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '24%' }}></div>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Upgrade Plan
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard