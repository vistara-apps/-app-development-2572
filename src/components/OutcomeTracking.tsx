import React, { useState } from 'react'
import { Target, TrendingUp, TrendingDown, Calendar, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export function OutcomeTracking() {
  const [decisions, setDecisions] = useState([
    {
      id: 1,
      title: 'Implement New Onboarding Flow',
      modelUsed: 'Feature Prioritization Model',
      predictedOutcome: '+15% user activation',
      actualOutcome: '+18% user activation',
      status: 'completed',
      decisionDate: '2024-01-15',
      measurementDate: '2024-02-15',
      accuracy: 'high'
    },
    {
      id: 2,
      title: 'Reduce Pro Plan Price by $10',
      modelUsed: 'Pricing Strategy Model',
      predictedOutcome: '+25% conversion rate',
      actualOutcome: '+22% conversion rate',
      status: 'completed',
      decisionDate: '2024-01-20',
      measurementDate: '2024-02-20',
      accuracy: 'medium'
    },
    {
      id: 3,
      title: 'Launch Mobile App Beta',
      modelUsed: 'Market Entry Model',
      predictedOutcome: '10K+ downloads in Q1',
      actualOutcome: 'Pending measurement',
      status: 'monitoring',
      decisionDate: '2024-02-01',
      measurementDate: '2024-03-31',
      accuracy: 'pending'
    }
  ])

  const [showLogForm, setShowLogForm] = useState(false)
  const [newDecision, setNewDecision] = useState({
    title: '',
    modelUsed: '',
    predictedOutcome: '',
    actualOutcome: ''
  })

  const handleLogOutcome = () => {
    if (newDecision.title && newDecision.actualOutcome) {
      setDecisions([...decisions, {
        id: decisions.length + 1,
        title: newDecision.title,
        modelUsed: newDecision.modelUsed,
        predictedOutcome: newDecision.predictedOutcome,
        actualOutcome: newDecision.actualOutcome,
        status: 'completed',
        decisionDate: new Date().toISOString().split('T')[0],
        measurementDate: new Date().toISOString().split('T')[0],
        accuracy: 'medium'
      }])
      setNewDecision({ title: '', modelUsed: '', predictedOutcome: '', actualOutcome: '' })
      setShowLogForm(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'monitoring':
        return <Clock className="w-5 h-5 text-yellow-400" />
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-400" />
    }
  }

  const getAccuracyColor = (accuracy: string) => {
    switch (accuracy) {
      case 'high':
        return 'text-green-400'
      case 'medium':
        return 'text-yellow-400'
      case 'low':
        return 'text-red-400'
      default:
        return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-dark-text">Outcome Tracking</h2>
          <p className="text-dark-textSecondary mt-1">Track and validate the effectiveness of your decisions</p>
        </div>
        <button
          onClick={() => setShowLogForm(true)}
          className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
        >
          <Target className="w-4 h-4" />
          <span>Log Outcome</span>
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="metric-card">
          <div className="flex items-center space-x-3 mb-3">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="text-sm text-dark-textSecondary">Model Accuracy</span>
          </div>
          <p className="text-2xl font-bold text-dark-text">87%</p>
          <p className="text-sm text-green-400">+5% vs last month</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center space-x-3 mb-3">
            <Target className="w-5 h-5 text-accent" />
            <span className="text-sm text-dark-textSecondary">Decisions Tracked</span>
          </div>
          <p className="text-2xl font-bold text-dark-text">24</p>
          <p className="text-sm text-dark-textSecondary">This quarter</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center space-x-3 mb-3">
            <CheckCircle className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-dark-textSecondary">Success Rate</span>
          </div>
          <p className="text-2xl font-bold text-dark-text">78%</p>
          <p className="text-sm text-blue-400">Above target</p>
        </div>
      </div>

      {/* Log Outcome Form */}
      {showLogForm && (
        <div className="metric-card">
          <h3 className="text-lg font-semibold mb-4">Log Decision Outcome</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-text mb-2">Decision Title</label>
              <input
                type="text"
                value={newDecision.title}
                onChange={(e) => setNewDecision({ ...newDecision, title: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="e.g., Implemented new checkout flow"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Model Used</label>
              <input
                type="text"
                value={newDecision.modelUsed}
                onChange={(e) => setNewDecision({ ...newDecision, modelUsed: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="e.g., Feature Prioritization Model"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Predicted Outcome</label>
              <input
                type="text"
                value={newDecision.predictedOutcome}
                onChange={(e) => setNewDecision({ ...newDecision, predictedOutcome: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="e.g., +10% conversion rate"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-text mb-2">Actual Outcome</label>
              <input
                type="text"
                value={newDecision.actualOutcome}
                onChange={(e) => setNewDecision({ ...newDecision, actualOutcome: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-accent"
                placeholder="e.g., +12% conversion rate"
              />
            </div>
          </div>
          <div className="flex space-x-3 mt-6">
            <button
              onClick={handleLogOutcome}
              className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              Log Outcome
            </button>
            <button
              onClick={() => setShowLogForm(false)}
              className="px-4 py-2 bg-dark-bg border border-dark-border text-dark-text rounded-lg hover:bg-dark-surface transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Decisions List */}
      <div className="space-y-4">
        {decisions.map((decision) => (
          <div key={decision.id} className="metric-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                {getStatusIcon(decision.status)}
                <div>
                  <h3 className="font-semibold text-dark-text">{decision.title}</h3>
                  <p className="text-sm text-dark-textSecondary">{decision.modelUsed}</p>
                </div>
              </div>
              <span className={`text-sm font-medium ${getAccuracyColor(decision.accuracy)}`}>
                {decision.accuracy === 'pending' ? 'Pending' : `${decision.accuracy} accuracy`}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-dark-textSecondary">Predicted:</span>
                </div>
                <p className="text-dark-text">{decision.predictedOutcome}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  {decision.actualOutcome.includes('Pending') ? (
                    <Clock className="w-4 h-4 text-yellow-400" />
                  ) : (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  )}
                  <span className="text-sm text-dark-textSecondary">Actual:</span>
                </div>
                <p className="text-dark-text">{decision.actualOutcome}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm text-dark-textSecondary pt-4 border-t border-dark-border">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Decision: {decision.decisionDate}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="w-4 h-4" />
                  <span>Measured: {decision.measurementDate}</span>
                </div>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${
                decision.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                decision.status === 'monitoring' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {decision.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}