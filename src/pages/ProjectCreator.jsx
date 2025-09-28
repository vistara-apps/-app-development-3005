import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Play, 
  Plus, 
  Image, 
  Music, 
  Type, 
  Settings,
  Download,
  Share2,
  Wand2
} from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'

const ProjectCreator = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [project, setProject] = useState({
    name: '',
    template: null,
    textContent: '',
    selectedAssets: [],
    duration: 30
  })

  const templates = [
    {
      id: 1,
      name: 'Modern Slideshow',
      thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
      category: 'Business',
      duration: '30s'
    },
    {
      id: 2,
      name: 'Social Media Promo',
      thumbnail: 'https://images.unsplash.com/photo-1596974890143-ee2732c6e2ae?w=300&h=200&fit=crop',
      category: 'Marketing',
      duration: '15s'
    },
    {
      id: 3,
      name: 'Product Showcase',
      thumbnail: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=300&h=200&fit=crop',
      category: 'E-commerce',
      duration: '45s'
    },
    {
      id: 4,
      name: 'Tutorial Layout',
      thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&h=200&fit=crop',
      category: 'Education',
      duration: '60s'
    }
  ]

  const mediaAssets = [
    {
      id: 1,
      type: 'video',
      url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
      name: 'Office Meeting',
      duration: '10s'
    },
    {
      id: 2,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1596974890143-ee2732c6e2ae?w=300&h=200&fit=crop',
      name: 'Modern Workspace',
      duration: '5s'
    },
    {
      id: 3,
      type: 'video',
      url: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=300&h=200&fit=crop',
      name: 'Product Demo',
      duration: '15s'
    },
    {
      id: 4,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&h=200&fit=crop',
      name: 'Team Collaboration',
      duration: '8s'
    }
  ]

  const steps = [
    { id: 1, name: 'Project Setup', description: 'Name your project and set basic options' },
    { id: 2, name: 'Template Selection', description: 'Choose a template that fits your needs' },
    { id: 3, name: 'Content Input', description: 'Add your text content and messaging' },
    { id: 4, name: 'Media Selection', description: 'Choose images and videos from our library' },
    { id: 5, name: 'Preview & Export', description: 'Review your video and export' }
  ]

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleTemplateSelect = (template) => {
    setProject({ ...project, template })
  }

  const handleAssetToggle = (asset) => {
    const isSelected = project.selectedAssets.find(a => a.id === asset.id)
    if (isSelected) {
      setProject({
        ...project,
        selectedAssets: project.selectedAssets.filter(a => a.id !== asset.id)
      })
    } else {
      setProject({
        ...project,
        selectedAssets: [...project.selectedAssets, asset]
      })
    }
  }

  const handleGenerate = () => {
    // Simulate video generation
    alert('Video generation started! You will be notified when it\'s ready.')
    navigate('/dashboard')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-dark-text-primary mb-4">Project Setup</h2>
              <p className="text-dark-text-secondary mb-6">Let's start by setting up your new video project.</p>
            </div>
            
            <Card>
              <div className="space-y-4">
                <Input
                  label="Project Name"
                  placeholder="Enter your project name"
                  value={project.name}
                  onChange={(e) => setProject({ ...project, name: e.target.value })}
                />
                
                <div>
                  <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                    Video Duration
                  </label>
                  <select 
                    className="w-full px-3 py-2 bg-dark-surface border border-gray-700 rounded-md text-dark-text-primary"
                    value={project.duration}
                    onChange={(e) => setProject({ ...project, duration: parseInt(e.target.value) })}
                  >
                    <option value={15}>15 seconds</option>
                    <option value={30}>30 seconds</option>
                    <option value={60}>1 minute</option>
                    <option value={120}>2 minutes</option>
                  </select>
                </div>
              </div>
            </Card>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-dark-text-primary mb-4">Choose Template</h2>
              <p className="text-dark-text-secondary mb-6">Select a template that matches your video style and purpose.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {templates.map((template) => (
                <Card 
                  key={template.id}
                  className={`cursor-pointer transition-all ${
                    project.template?.id === template.id 
                      ? 'ring-2 ring-primary bg-dark-surface/80' 
                      : 'hover:bg-dark-surface/60'
                  }`}
                  onClick={() => handleTemplateSelect(template)}
                >
                  <div className="relative">
                    <img
                      src={template.thumbnail}
                      alt={template.name}
                      className="w-full h-32 object-cover rounded mb-4"
                    />
                    <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                      {template.duration}
                    </div>
                  </div>
                  <h3 className="font-semibold text-dark-text-primary mb-2">{template.name}</h3>
                  <p className="text-sm text-dark-text-secondary">{template.category}</p>
                </Card>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-dark-text-primary mb-4">Add Your Content</h2>
              <p className="text-dark-text-secondary mb-6">Enter the text content for your video. AI will help optimize the layout.</p>
            </div>
            
            <Card>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                    Main Message
                  </label>
                  <textarea
                    className="w-full px-3 py-2 bg-dark-surface border border-gray-700 rounded-md text-dark-text-primary placeholder-gray-500 h-32"
                    placeholder="Enter your main message or script here..."
                    value={project.textContent}
                    onChange={(e) => setProject({ ...project, textContent: e.target.value })}
                  />
                </div>
                
                <div className="flex items-center space-x-4">
                  <Button variant="outline" size="sm">
                    <Wand2 className="w-4 h-4 mr-2" />
                    AI Enhance
                  </Button>
                  <Button variant="outline" size="sm">
                    <Type className="w-4 h-4 mr-2" />
                    Add Captions
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-dark-text-primary mb-4">Select Media Assets</h2>
              <p className="text-dark-text-secondary mb-6">Choose images and videos from our royalty-free library.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              {mediaAssets.map((asset) => (
                <Card 
                  key={asset.id}
                  className={`cursor-pointer transition-all ${
                    project.selectedAssets.find(a => a.id === asset.id)
                      ? 'ring-2 ring-primary' 
                      : 'hover:bg-dark-surface/60'
                  }`}
                  onClick={() => handleAssetToggle(asset)}
                >
                  <div className="relative">
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="w-full h-24 object-cover rounded mb-3"
                    />
                    <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center">
                      {asset.type === 'video' ? <Play className="w-3 h-3 mr-1" /> : <Image className="w-3 h-3 mr-1" />}
                      {asset.duration}
                    </div>
                    {project.selectedAssets.find(a => a.id === asset.id) && (
                      <div className="absolute top-2 right-2 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-medium text-dark-text-primary text-sm">{asset.name}</h3>
                </Card>
              ))}
            </div>
            
            <Card>
              <h3 className="font-semibold text-dark-text-primary mb-4">Selected Assets ({project.selectedAssets.length})</h3>
              <div className="flex flex-wrap gap-2">
                {project.selectedAssets.map((asset) => (
                  <div key={asset.id} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                    {asset.name}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-dark-text-primary mb-4">Preview & Export</h2>
              <p className="text-dark-text-secondary mb-6">Review your video settings and generate your final video.</p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <h3 className="font-semibold text-dark-text-primary mb-4">Video Preview</h3>
                <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <Play className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-400">Preview will appear here</p>
                  </div>
                </div>
                <Button className="w-full">
                  <Play className="w-4 h-4 mr-2" />
                  Generate Preview
                </Button>
              </Card>
              
              <Card>
                <h3 className="font-semibold text-dark-text-primary mb-4">Project Summary</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-dark-text-secondary">Project Name:</span>
                    <span className="ml-2 font-medium text-dark-text-primary">{project.name || 'Untitled Project'}</span>
                  </div>
                  <div>
                    <span className="text-dark-text-secondary">Template:</span>
                    <span className="ml-2 font-medium text-dark-text-primary">{project.template?.name || 'None selected'}</span>
                  </div>
                  <div>
                    <span className="text-dark-text-secondary">Duration:</span>
                    <span className="ml-2 font-medium text-dark-text-primary">{project.duration}s</span>
                  </div>
                  <div>
                    <span className="text-dark-text-secondary">Media Assets:</span>
                    <span className="ml-2 font-medium text-dark-text-primary">{project.selectedAssets.length} items</span>
                  </div>
                </div>
                
                <div className="mt-6 space-y-3">
                  <Button className="w-full" onClick={handleGenerate}>
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate Video
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Advanced Settings
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-dark-text-primary">Create New Video</h1>
              <p className="text-dark-text-secondary">Step {currentStep} of {steps.length}</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`flex-1 ${index < steps.length - 1 ? 'mr-4' : ''}`}
              >
                <div className={`h-2 rounded-full ${
                  step.id <= currentStep ? 'bg-primary' : 'bg-gray-700'
                }`}></div>
                <div className="mt-2">
                  <p className={`text-sm font-medium ${
                    step.id === currentStep ? 'text-dark-text-primary' : 'text-dark-text-secondary'
                  }`}>
                    {step.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="mb-8">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          
          {currentStep < steps.length ? (
            <Button onClick={handleNext}>
              Next Step
            </Button>
          ) : (
            <Button onClick={handleGenerate}>
              Generate Video
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCreator