import React, { useState } from 'react'
import { Brain, Plus, Play, Edit, Trash2, Target, TrendingUp } from 'lucide-react'

const DecisionModels = () => {
  const [models] = useState([
    {
      id: 1,
      name: 'Feature Prioritization Matrix',
      type: 'Feature Planning',
      status: 'active',
      accuracy: '87%',
      lastUsed: '2 days ago',
      description: 'ML model for prioritizing features based on user value and effort estimation'
    },
    {
      id: 2,
      name: 'Churn Prediction Model',
      type: 'User Retention',
      status: 'training',
      accuracy: '92%',
      lastUsed: '1 week ago',
      description: 'Predicts user churn risk based on engagement patterns and usage analytics'
    },
    {
      id: 3,
      name: 'Pricing Optimization',
      type: 'Revenue Strategy',
      status: 'active',
      accuracy: '78%',
      lastUsed: '5 days ago',
      description: 'Optimizes pricing strategies based on market data and user behavior'
    }
  ])

  const templates = [
    { name: 'A/B Test Analysis', type: 'Experimentation', icon: '🧪' },
    { name: 'Market Entry Strategy', type: 'Business Strategy', icon: '🌍' },
    { name: 'User Segmentation', type: 'Customer Analysis', icon: '👥' },
    { name: 'Product-Market Fit', type: 'Strategy', icon: '🎯' }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-500/20'
      case 'training': return 'text-yellow-400 bg-yellow-500/20'
      case 'inactive': return 'text-gray-400 bg-gray-500/20'
      default: return 'text-blue-400 bg-blue-500/20'
    }
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Decision Models</h1>
          <p className="mt-2 text-dark-text-secondary">
            Build and manage AI-powered decision frameworks
          </p>
        </div>
        
        <button className="btn-primary mt-4 sm:mt-0 flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create Model</span>
        </button>
      </div>

      {/* Active Models */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-dark-text-primary">Your Models</h2>
        
        <div className="space-y-4">
          {models.map((model) => (
            <div key={model.id} className="card p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Brain className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-dark-text-primary">{model.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(model.status)}`}>
                      {model.status}
                    </span>
                  </div>
                  
                  <p className="text-dark-text-secondary mb-3">{model.description}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4 text-primary" />
                      <span className="text-dark-text-secondary">Type:</span>
                      <span className="text-dark-text-primary">{model.type}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-green-400" />
                      <span className="text-dark-text-secondary">Accuracy:</span>
                      <span className="text-dark-text-primary">{model.accuracy}</span>
                    </div>
                    <div>
                      <span className="text-dark-text-secondary">Last Used:</span>
                      <span className="text-dark-text-primary ml-1">{model.lastUsed}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mt-4 lg:mt-0">
                  <button className="btn-primary flex items-center space-x-2">
                    <Play className="h-4 w-4" />
                    <span>Run Model</span>
                  </button>
                  <button className="btn-secondary">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="text-red-400 hover:text-red-300 p-2">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-dark-text-primary">Model Templates</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {templates.map((template, index) => (
            <div key={index} className="card p-6 hover:bg-dark-border/50 transition-colors cursor-pointer">
              <div className="text-center">
                <div className="text-3xl mb-3">{template.icon}</div>
                <h3 className="font-semibold text-dark-text-primary mb-1">{template.name}</h3>
                <p className="text-sm text-dark-text-secondary mb-4">{template.type}</p>
                <button className="btn-secondary w-full">
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DecisionModels