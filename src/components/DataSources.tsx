import React, { useState } from 'react'
import { Plus, ExternalLink, CheckCircle, AlertCircle, Database } from 'lucide-react'

export function DataSources() {
  const [sources, setSources] = useState([
    {
      id: 1,
      name: 'Amplitude',
      type: 'Product Analytics',
      status: 'connected',
      lastSync: '2 minutes ago',
      records: '2.4M events'
    },
    {
      id: 2,
      name: 'Mixpanel',
      type: 'Product Analytics',
      status: 'connected',
      lastSync: '1 hour ago',
      records: '1.8M events'
    },
    {
      id: 3,
      name: 'Stripe',
      type: 'Payment Data',
      status: 'error',
      lastSync: '3 days ago',
      records: '45K transactions'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newSource, setNewSource] = useState({
    name: '',
    type: '',
    apiKey: ''
  })

  const handleAddSource = () => {
    if (newSource.name && newSource.type) {
      setSources([...sources, {
        id: sources.length + 1,
        name: newSource.name,
        type: newSource.type,
        status: 'connected',
        lastSync: 'Just now',
        records: '0 records'
      }])
      setNewSource({ name: '', type: '', apiKey: '' })
      setShowAddForm(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-dark-text">Data Sources</h2>
          <p className="text-dark-textSecondary mt-1">Manage your connected data sources and integrations</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Source</span>
        </button>
      </div>

      {/* Add Source Form */}
      {showAddForm && (
        <div className="metric-card">
          <h3 className="text-lg font-semibold mb-4">Add Data Source</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Source Name</label>
              <input
                type="text"
                value={newSource.name}
                onChange={(e) => setNewSource({ ...newSource, name: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="e.g., Google Analytics"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Type</label>
              <select
                value={newSource.type}
                onChange={(e) => setNewSource({ ...newSource, type: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
              >
                <option value="">Select type</option>
                <option value="Product Analytics">Product Analytics</option>
                <option value="Payment Data">Payment Data</option>
                <option value="Marketing Data">Marketing Data</option>
                <option value="Customer Support">Customer Support</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-text mb-2">API Key</label>
              <input
                type="password"
                value={newSource.apiKey}
                onChange={(e) => setNewSource({ ...newSource, apiKey: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="Enter your API key"
              />
            </div>
          </div>
          <div className="flex space-x-3 mt-6">
            <button
              onClick={handleAddSource}
              className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              Connect Source
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-dark-bg border border-dark-border text-dark-text rounded-lg hover:bg-dark-surface transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Sources List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sources.map((source) => (
          <div key={source.id} className="metric-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-dark-bg rounded-lg">
                  <Database className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-text">{source.name}</h3>
                  <p className="text-sm text-dark-textSecondary">{source.type}</p>
                </div>
              </div>
              <div className={`flex items-center space-x-1 text-sm ${
                source.status === 'connected' ? 'text-green-400' : 'text-red-400'
              }`}>
                {source.status === 'connected' ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                <span className="capitalize">{source.status}</span>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">Last Sync:</span>
                <span className="text-dark-text">{source.lastSync}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">Records:</span>
                <span className="text-dark-text">{source.records}</span>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-4 pt-4 border-t border-dark-border">
              <button className="text-accent hover:text-blue-400 text-sm flex items-center space-x-1">
                <ExternalLink className="w-4 h-4" />
                <span>Configure</span>
              </button>
              <button className="text-dark-textSecondary hover:text-dark-text text-sm">
                Sync Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}