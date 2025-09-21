import React, { useState } from 'react'
import { Database, Plus, Check, AlertCircle, Settings } from 'lucide-react'

const DataSources = () => {
  const [connectedSources, setConnectedSources] = useState([
    {
      id: 1,
      name: 'Amplitude',
      type: 'analytics',
      status: 'connected',
      lastSync: '2 minutes ago',
      records: '1.2M events'
    },
    {
      id: 2,
      name: 'Mixpanel',
      type: 'analytics',
      status: 'connected',
      lastSync: '5 minutes ago',
      records: '890K events'
    }
  ])

  const availableSources = [
    { name: 'Google Analytics', type: 'Web Analytics', icon: '📊' },
    { name: 'Salesforce', type: 'CRM', icon: '☁️' },
    { name: 'HubSpot', type: 'Marketing', icon: '🚀' },
    { name: 'Segment', type: 'Customer Data', icon: '🔄' },
    { name: 'PostHog', type: 'Product Analytics', icon: '📈' },
    { name: 'Custom API', type: 'Custom Integration', icon: '🔗' }
  ]

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Data Sources</h1>
          <p className="mt-2 text-dark-text-secondary">
            Connect and manage your product data sources
          </p>
        </div>
        
        <button className="btn-primary mt-4 sm:mt-0 flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Data Source</span>
        </button>
      </div>

      {/* Connected Sources */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-dark-text-primary">Connected Sources</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {connectedSources.map((source) => (
            <div key={source.id} className="card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <Database className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-text-primary">{source.name}</h3>
                    <p className="text-sm text-dark-text-secondary">{source.type}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-green-400" />
                  <Settings className="h-4 w-4 text-dark-text-secondary hover:text-dark-text-primary cursor-pointer" />
                </div>
              </div>
              
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-dark-text-secondary">Last Sync:</span>
                  <span className="text-dark-text-primary">{source.lastSync}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-dark-text-secondary">Records:</span>
                  <span className="text-dark-text-primary">{source.records}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Sources */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-dark-text-primary">Available Integrations</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableSources.map((source, index) => (
            <div key={index} className="card p-6 hover:bg-dark-border/50 transition-colors cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{source.icon}</div>
                <div>
                  <h3 className="font-semibold text-dark-text-primary">{source.name}</h3>
                  <p className="text-sm text-dark-text-secondary">{source.type}</p>
                </div>
              </div>
              
              <button className="mt-4 w-full btn-secondary">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DataSources