import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Play, 
  Zap, 
  Database, 
  Share2, 
  BarChart3, 
  Star,
  ArrowRight,
  Check,
  Sparkles,
  Video,
  Image,
  Music
} from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const Landing = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro')

  const features = [
    {
      icon: Zap,
      title: 'Automated Video Assembly',
      description: 'Input text, select templates, and generate professional videos in minutes using AI-powered automation.',
      gradient: 'gradient-orange'
    },
    {
      icon: Database,
      title: 'Extensive Media Library',
      description: 'Access thousands of royalty-free video clips, images, and music tracks to enhance your content.',
      gradient: 'gradient-purple'
    },
    {
      icon: Share2,
      title: 'Cross-Platform Promotion',
      description: 'Distribute your videos across multiple social media platforms with one-click publishing.',
      gradient: 'gradient-cyan'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track views, engagement, and ROI with comprehensive analytics and actionable insights.',
      gradient: 'gradient-pink'
    }
  ]

  const plans = [
    {
      name: 'Basic',
      price: 19,
      description: 'Perfect for getting started',
      features: [
        'Up to 10 videos per month',
        'Basic templates',
        'Standard media library',
        '720p video export',
        'Email support'
      ]
    },
    {
      name: 'Pro',
      price: 49,
      description: 'Most popular for creators',
      features: [
        'Up to 50 videos per month',
        'Premium templates',
        'Full media library access',
        '4K video export',
        'Priority support',
        'Analytics dashboard',
        'Social media integration'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: 99,
      description: 'For teams and agencies',
      features: [
        'Unlimited videos',
        'Custom templates',
        'Enterprise media library',
        '4K video export',
        '24/7 support',
        'Advanced analytics',
        'Team collaboration',
        'White-label options'
      ]
    }
  ]

  const stats = [
    { label: 'Videos Created', value: '50K+' },
    { label: 'Active Users', value: '10K+' },
    { label: 'Media Assets', value: '100K+' },
    { label: 'Time Saved', value: '1M+ hrs' }
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-dark-text-primary mb-6">
                Sinoogle Creativeszed
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Video Fremptions
                </span>
              </h1>
              <p className="text-xl text-dark-text-secondary mb-8 leading-relaxed">
                Effortlessly generate and promote videos that convert. Create professional content in minutes with our AI-powered platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/dashboard">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Creating
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Watch Demo
                  <Play className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
            
            {/* Preview Dashboard */}
            <div className="relative animate-slide-up">
              <div className="bg-dark-surface rounded-xl border border-gray-700 shadow-2xl overflow-hidden">
                <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-dark-text-primary">My Projects</h3>
                    <Button size="sm">New Video</Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="w-full h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded mb-2"></div>
                      <p className="text-sm text-dark-text-primary">Product Demo</p>
                      <p className="text-xs text-dark-text-secondary">2 min ago</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="w-full h-20 bg-gradient-to-r from-green-500 to-cyan-500 rounded mb-2"></div>
                      <p className="text-sm text-dark-text-primary">Tutorial Video</p>
                      <p className="text-xs text-dark-text-secondary">1 hour ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-surface/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-dark-text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-dark-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-dark-text-primary mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto">
              Everything you need to create, optimize, and promote videos that drive results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className={`gradient-card ${feature.gradient} animate-fade-in`}>
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <feature.icon className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-white/90 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-dark-text-primary mb-4">
              Simple Pricing
            </h2>
            <p className="text-xl text-dark-text-secondary">
              Choose the plan that fits your needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative ${
                  plan.popular ? 'ring-2 ring-primary' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}
                
                <Card className={`h-full ${plan.popular ? 'bg-dark-surface border-primary' : ''}`}>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-dark-text-primary mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-dark-text-secondary mb-4">{plan.description}</p>
                    <div className="text-4xl font-bold text-dark-text-primary">
                      ${plan.price}
                      <span className="text-lg text-dark-text-secondary">/mo</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-dark-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    variant={plan.popular ? 'primary' : 'secondary'}
                    className="w-full"
                    onClick={() => setSelectedPlan(plan.name.toLowerCase())}
                  >
                    Get Started
                  </Button>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12">
            <Sparkles className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Video Creation?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of creators who are already using AutoVideo Pro to scale their content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
                  Start Free Trial
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-surface border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                  <Play className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold text-dark-text-primary">AutoVideo Pro</span>
              </div>
              <p className="text-dark-text-secondary">
                Effortlessly generate and promote videos that convert.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-dark-text-primary mb-4">Product</h3>
              <ul className="space-y-2 text-dark-text-secondary">
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-dark-text-primary mb-4">Resources</h3>
              <ul className="space-y-2 text-dark-text-secondary">
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Tutorials</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-dark-text-primary mb-4">Company</h3>
              <ul className="space-y-2 text-dark-text-secondary">
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-dark-text-secondary">
            <p>&copy; 2024 AutoVideo Creator Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing