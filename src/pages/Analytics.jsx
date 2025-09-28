import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  Eye, 
  Heart, 
  Share2, 
  Download,
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('views')
  const [analytics, setAnalytics] = useState({
    overview: {
      totalViews: 15420,
      totalEngagement: 8.5,
      totalShares: 342,
      conversionRate: 3.2
    },
    trends: [],
    topVideos: [],
    demographics: []
  })

  useEffect(() => {
    // Simulate loading analytics data
    setAnalytics({
      overview: {
        totalViews: 15420,
        totalEngagement: 8.5,
        totalShares: 342,
        conversionRate: 3.2
      },
      trends: [
        { date: '2024-01-08', views: 1200, engagement: 7.2, shares: 45 },
        { date: '2024-01-09', views: 1450, engagement: 8.1, shares: 52 },
        { date: '2024-01-10', views: 1680, engagement: 9.3, shares: 61 },
        { date: '2024-01-11', views: 1320, engagement: 7.8, shares: 38 },
        { date: '2024-01-12', views: 1890, engagement: 10.2, shares: 73 },
        { date: '2024-01-13', views: 2100, engagement: 11.5, shares: 84 },
        { date: '2024-01-14', views: 1780, engagement: 9.7, shares: 67 }
      ],
      topVideos: [
        {
          id: 1,
          title: 'Product Demo Video',
          thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
          views: 5240,
          engagement: 12.3,
          shares: 156,
          ctr: 4.2
        },
        {
          id: 2,
          title: 'Tutorial: Getting Started',
          thumbnail: 'https://images.unsplash.com/photo-1596974890143-ee2732c6e2ae?w=300&h=200&fit=crop',
          views: 3890,
          engagement: 9.8,
          shares: 98,
          ctr: 3.1
        },
        {
          id: 3,
          title: 'Brand Story Video',
          thumbnail: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=300&h=200&fit=crop',
          views: 2760,
          engagement: 8.4,
          shares: 67,
          ctr: 2.8
        }
      ],
      demographics: [
        { label: '18-24', value: 25, color: '#3b82f6' },
        { label: '25-34', value: 35, color: '#10b981' },
        { label: '35-44', value: 22, color: '#f59e0b' },
        { label: '45-54', value: 12, color: '#ef4444' },
        { label: '55+', value: 6, color: '#8b5cf6' }
      ]
    })
  }, [timeRange])

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' },
    { value: '1y', label: 'Last year' }
  ]

  const metrics = [
    { value: 'views', label: 'Views', icon: Eye },
    { value: 'engagement', label: 'Engagement', icon: Heart },
    { value: 'shares', label: 'Shares', icon: Share2 }
  ]

  const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-dark-text-secondary text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-dark-text-primary">{value}</p>
          {change && (
            <p className={`text-sm flex items-center mt-1 ${
              change > 0 ? 'text-green-500' : 'text-red-500'
            }`}>
              <TrendingUp className="w-4 h-4 mr-1" />
              {change > 0 ? '+' : ''}{change}%
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </Card>
  )

  const ChartCard = ({ children, title, className = '' }) => (
    <Card className={className}>
      <h3 className="text-lg font-semibold text-dark-text-primary mb-4">{title}</h3>
      {children}
    </Card>
  )

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-dark-text-primary mb-2">Analytics Dashboard</h1>
            <p className="text-dark-text-secondary">
              Track your video performance and optimize your content strategy
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-dark-surface border border-gray-700 rounded-md text-dark-text-primary"
            >
              {timeRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
            
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Views"
            value={analytics.overview.totalViews.toLocaleString()}
            change={12.5}
            icon={Eye}
            color="bg-blue-500"
          />
          <StatCard
            title="Engagement Rate"
            value={`${analytics.overview.totalEngagement}%`}
            change={8.2}
            icon={Heart}
            color="bg-green-500"
          />
          <StatCard
            title="Total Shares"
            value={analytics.overview.totalShares.toLocaleString()}
            change={15.7}
            icon={Share2}
            color="bg-purple-500"
          />
          <StatCard
            title="Conversion Rate"
            value={`${analytics.overview.conversionRate}%`}
            change={-2.1}
            icon={TrendingUp}
            color="bg-orange-500"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Trends Chart */}
          <ChartCard title="Performance Trends" className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-4">
              {metrics.map(metric => (
                <button
                  key={metric.value}
                  onClick={() => setSelectedMetric(metric.value)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                    selectedMetric === metric.value
                      ? 'bg-primary text-white'
                      : 'text-dark-text-secondary hover:text-dark-text-primary'
                  }`}
                >
                  <metric.icon className="w-4 h-4" />
                  <span>{metric.label}</span>
                </button>
              ))}
            </div>
            
            {/* Simple chart representation */}
            <div className="h-64 bg-gray-800 rounded-lg flex items-end justify-between p-4 space-x-2">
              {analytics.trends.map((point, index) => {
                const height = selectedMetric === 'views' 
                  ? (point.views / 2500) * 100
                  : selectedMetric === 'engagement'
                  ? (point.engagement / 15) * 100
                  : (point.shares / 100) * 100
                
                return (
                  <div
                    key={index}
                    className="bg-primary rounded-t flex-1 min-h-[20px] hover:bg-primary/80 transition-colors"
                    style={{ height: `${Math.max(height, 20)}%` }}
                    title={`${point.date}: ${
                      selectedMetric === 'views' ? point.views.toLocaleString() :
                      selectedMetric === 'engagement' ? `${point.engagement}%` :
                      point.shares.toString()
                    }`}
                  />
                )
              })}
            </div>
          </ChartCard>

          {/* Demographics */}
          <ChartCard title="Audience Demographics">
            <div className="space-y-4">
              {analytics.demographics.map((demo, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-dark-text-secondary">{demo.label}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ 
                          width: `${demo.value}%`,
                          backgroundColor: demo.color
                        }}
                      />
                    </div>
                    <span className="text-dark-text-primary font-medium">{demo.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>

        {/* Top Videos */}
        <ChartCard title="Top Performing Videos">
          <div className="space-y-4">
            {analytics.topVideos.map((video, index) => (
              <div key={video.id} className="flex items-center space-x-4 p-4 bg-gray-800 rounded-lg">
                <div className="flex-shrink-0">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-16 h-12 object-cover rounded"
                  />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-semibold text-dark-text-primary">{video.title}</h4>
                  <div className="flex items-center space-x-4 text-sm text-dark-text-secondary mt-1">
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {video.views.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {video.engagement}%
                    </span>
                    <span className="flex items-center">
                      <Share2 className="w-4 h-4 mr-1" />
                      {video.shares}
                    </span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-semibold text-dark-text-primary">{video.ctr}%</div>
                  <div className="text-sm text-dark-text-secondary">CTR</div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Insights & Recommendations */}
        <div className="grid md:grid-cols-2 gap-8">
          <ChartCard title="Key Insights">
            <div className="space-y-4">
              <div className="p-4 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                <h4 className="font-semibold text-blue-400 mb-2">Peak Performance Time</h4>
                <p className="text-dark-text-secondary text-sm">
                  Your videos perform best when posted between 2-4 PM on weekdays.
                </p>
              </div>
              
              <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                <h4 className="font-semibold text-green-400 mb-2">Engagement Trend</h4>
                <p className="text-dark-text-secondary text-sm">
                  Video engagement has increased by 23% this month compared to last month.
                </p>
              </div>
              
              <div className="p-4 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                <h4 className="font-semibold text-orange-400 mb-2">Content Opportunity</h4>
                <p className="text-dark-text-secondary text-sm">
                  Tutorial videos show 40% higher engagement than other content types.
                </p>
              </div>
            </div>
          </ChartCard>

          <ChartCard title="Recommendations">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <h4 className="font-medium text-dark-text-primary">Optimize Video Length</h4>
                  <p className="text-dark-text-secondary text-sm">
                    Consider creating more 60-90 second videos for higher completion rates.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                <div>
                  <h4 className="font-medium text-dark-text-primary">Increase Tutorial Content</h4>
                  <p className="text-dark-text-secondary text-sm">
                    Tutorial videos show strong performance - create 2-3 more this month.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
                <div>
                  <h4 className="font-medium text-dark-text-primary">Cross-Platform Strategy</h4>
                  <p className="text-dark-text-secondary text-sm">
                    Expand to TikTok and Instagram Reels for 25-34 age demographic.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                <div>
                  <h4 className="font-medium text-dark-text-primary">A/B Test Thumbnails</h4>
                  <p className="text-dark-text-secondary text-sm">
                    Test different thumbnail styles to improve click-through rates.
                  </p>
                </div>
              </div>
            </div>
          </ChartCard>
        </div>
      </main>
    </div>
  )
}

export default Analytics