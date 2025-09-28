import { useState, useEffect } from 'react'
import { Search, Filter, Grid, List, Play, Download, Heart, Image, Music, Video } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'

const MediaLibrary = () => {
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [mediaAssets, setMediaAssets] = useState([])

  useEffect(() => {
    // Simulate loading media assets
    setMediaAssets([
      {
        id: 1,
        type: 'video',
        title: 'Modern Office Meeting',
        thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
        duration: '15s',
        category: 'business',
        tags: ['office', 'meeting', 'professional'],
        downloads: 1250,
        liked: false
      },
      {
        id: 2,
        type: 'image',
        title: 'Creative Workspace',
        thumbnail: 'https://images.unsplash.com/photo-1596974890143-ee2732c6e2ae?w=400&h=300&fit=crop',
        category: 'lifestyle',
        tags: ['workspace', 'creative', 'modern'],
        downloads: 890,
        liked: true
      },
      {
        id: 3,
        type: 'video',
        title: 'Product Showcase',
        thumbnail: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=300&fit=crop',
        duration: '20s',
        category: 'product',
        tags: ['product', 'showcase', 'demo'],
        downloads: 2100,
        liked: false
      },
      {
        id: 4,
        type: 'audio',
        title: 'Upbeat Corporate Music',
        thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
        duration: '2:30',
        category: 'music',
        tags: ['corporate', 'upbeat', 'background'],
        downloads: 567,
        liked: false
      },
      {
        id: 5,
        type: 'image',
        title: 'Team Collaboration',
        thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
        category: 'business',
        tags: ['team', 'collaboration', 'office'],
        downloads: 1456,
        liked: true
      },
      {
        id: 6,
        type: 'video',
        title: 'Nature Timelapse',
        thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        duration: '30s',
        category: 'nature',
        tags: ['nature', 'timelapse', 'peaceful'],
        downloads: 3200,
        liked: false
      }
    ])
  }, [])

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'business', label: 'Business' },
    { id: 'lifestyle', label: 'Lifestyle' },
    { id: 'product', label: 'Product' },
    { id: 'nature', label: 'Nature' },
    { id: 'music', label: 'Music' }
  ]

  const types = [
    { id: 'all', label: 'All Types' },
    { id: 'video', label: 'Videos' },
    { id: 'image', label: 'Images' },
    { id: 'audio', label: 'Audio' }
  ]

  const filteredAssets = mediaAssets.filter(asset => {
    const matchesSearch = asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory
    const matchesType = selectedType === 'all' || asset.type === selectedType
    return matchesSearch && matchesCategory && matchesType
  })

  const handleLike = (id) => {
    setMediaAssets(assets => 
      assets.map(asset => 
        asset.id === id ? { ...asset, liked: !asset.liked } : asset
      )
    )
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />
      case 'image':
        return <Image className="w-4 h-4" />
      case 'audio':
        return <Music className="w-4 h-4" />
      default:
        return <Image className="w-4 h-4" />
    }
  }

  const AssetCard = ({ asset }) => (
    <Card className="group hover:bg-dark-surface/80 transition-all cursor-pointer">
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={asset.thumbnail}
          alt={asset.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-2">
            <Button size="sm" variant="secondary">
              <Play className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="secondary">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Type Badge */}
        <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded flex items-center space-x-1">
          {getTypeIcon(asset.type)}
          {asset.duration && <span className="text-xs">{asset.duration}</span>}
        </div>

        {/* Like Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleLike(asset.id)
          }}
          className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
        >
          <Heart className={`w-4 h-4 ${asset.liked ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-dark-text-primary mb-2">{asset.title}</h3>
        <div className="flex items-center justify-between text-sm text-dark-text-secondary">
          <span>{asset.downloads.toLocaleString()} downloads</span>
          <div className="flex items-center space-x-1">
            {asset.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="bg-gray-700 px-2 py-1 rounded text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )

  const AssetListItem = ({ asset }) => (
    <Card className="flex items-center space-x-4 hover:bg-dark-surface/80 transition-colors cursor-pointer">
      <img
        src={asset.thumbnail}
        alt={asset.title}
        className="w-16 h-12 object-cover rounded"
      />
      
      <div className="flex-1">
        <h3 className="font-semibold text-dark-text-primary">{asset.title}</h3>
        <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
          <span className="flex items-center space-x-1">
            {getTypeIcon(asset.type)}
            <span className="capitalize">{asset.type}</span>
          </span>
          {asset.duration && <span>{asset.duration}</span>}
          <span>{asset.downloads.toLocaleString()} downloads</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button size="sm" variant="outline">
          <Play className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="outline">
          <Download className="w-4 h-4" />
        </Button>
        <button
          onClick={() => handleLike(asset.id)}
          className="p-2 rounded-full hover:bg-gray-700 transition-colors"
        >
          <Heart className={`w-4 h-4 ${asset.liked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </button>
      </div>
    </Card>
  )

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-text-primary mb-2">Media Library</h1>
          <p className="text-dark-text-secondary">
            Browse thousands of royalty-free assets for your videos
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-gray-700 rounded-md text-dark-text-primary placeholder-gray-500"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 bg-dark-surface border border-gray-700 rounded-md text-dark-text-primary"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 bg-dark-surface border border-gray-700 rounded-md text-dark-text-primary"
            >
              {types.map(type => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-dark-text-secondary">
            Showing {filteredAssets.length} of {mediaAssets.length} assets
          </p>
        </div>

        {/* Assets Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAssets.map(asset => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAssets.map(asset => (
              <AssetListItem key={asset.id} asset={asset} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredAssets.length === 0 && (
          <div className="text-center py-12">
            <Image className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-dark-text-primary mb-2">No assets found</h3>
            <p className="text-dark-text-secondary">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Load More */}
        {filteredAssets.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Assets
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}

export default MediaLibrary