import React, { useState } from 'react'
import { Plus, Brain, Play, Edit, Trash2 } from 'lucide-react'

export function DecisionModels() {
  const [models, setModels] = useState([
    {
      id: 1,
      name: 'Feature Prioritization Model',
      type: 'Feature Planning',
      accuracy: 85,
      lastUsed: '2 days ago',
      predictions: 24,
      status: 'active'
    },
    {
      id: 2,
      name: 'Pricing Strategy Model',
      type: 'Revenue Optimization',
      accuracy: 92,
      lastUsed: '1 week ago',
      predictions: 8,
      status: 'active'
    },
    {
      id: 3,
      name: 'Churn Prediction Model',
      type: 'Customer Retention',
      accuracy: 78,
      lastUsed: '3 days ago',
      predictions: 156,
      status: 'training'
    }
  ])

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newModel, setNewModel] = useState({
    name: '',
    type: '',
    template: ''
  })

  const templates = [
    'Feature Prioritization',
    'Pricing Strategy',
    'Market Entry',
    'Product Launch',
    'User Segmentation',
    'Churn Prediction'
  ]

  const handleCreateModel = () => {
    if (newModel.name && newModel.type) {
      setModels([...models, {
        id: models.length + 1,
        name: newModel.name,
        type: newModel.type,
        accuracy: 0,
        lastUsed: 'Never',
        predictions: 0,
        status: 'training'
      }])
      setNewModel({ name: '', type: '', template: '' })
      setShowCreateForm(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-dark-text">Decision Models</h2>
          <p className="text-dark-textSecondary mt-1">Create and manage AI-powered decision frameworks</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Model</span>
        </button>
      </div>

      {/* Create Model Form */}
      {showCreateForm && (
        <div className="metric-card">
          <h3 className="text-lg font-semibold mb-4">Create Decision Model</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Model Name</label>
              <input
                type="text"
                value={newModel.name}
                onChange={(e) => setNewModel({ ...newModel, name: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="e.g., Q2 Feature Prioritization"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Problem Type</label>
              <input
                type="text"
                value={newModel.type}
                onChange={(e) => setNewModel({ ...newModel, type: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="e.g., Feature Planning"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-text mb-2">Template</label>
              <select
                value={newModel.template}
                onChange={(e) => setNewModel({ ...newModel, template: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
              >
                <option value="">Select a template or start from scratch</option>
                {templates.map((template) => (
                  <option key={template} value={template}>{template}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex space-x-3 mt-6">
            <button
              onClick={handleCreateModel}
              className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              Create Model
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 bg-dark-bg border border-dark-border text-dark-text rounded-lg hover:bg-dark-surface transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Models Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {models.map((model) => (
          <div key={model.id} className="metric-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-dark-bg rounded-lg">
                  <Brain className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-text">{model.name}</h3>
                  <p className="text-sm text-dark-textSecondary">{model.type}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${
                model.status === 'active' ? 'bg-green-500/20 text-green-400' :
                model.status === 'training' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {model.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-2xl font-bold text-dark-text">{model.accuracy}%</p>
                <p className="text-xs text-dark-textSecondary">Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-dark-text">{model.predictions}</p>
                <p className="text-xs text-dark-textSecondary">Predictions</p>
              </div>
            </div>
            
            <div className="text-sm text-dark-textSecondary mb-4">
              Last used: {model.lastUsed}
            </div>
            
            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-1">
                <Play className="w-4 h-4" />
                <span>Run Model</span>
              </button>
              <button className="p-2 bg-dark-bg border border-dark-border text-dark-textSecondary rounded-lg hover:text-dark-text transition-colors">
                <Edit className="w-4 h-4" />
              </button>
              <button className="p-2 bg-dark-bg border border-dark-border text-red-400 rounded-lg hover:bg-red-500/10 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}