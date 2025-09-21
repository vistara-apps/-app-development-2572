import React from 'react'
import { MetricCard } from './MetricCard'
import { Chart } from './Chart'
import { TrendingUp, Users, DollarSign, Target, AlertCircle, CheckCircle } from 'lucide-react'

export function Dashboard() {
  const metrics = [
    {
      title: 'Monthly Active Users',
      value: '2.4M',
      change: '+12.5%',
      trend: 'up' as const,
      icon: Users
    },
    {
      title: 'Revenue',
      value: '$1.2M',
      change: '+8.3%',
      trend: 'up' as const,
      icon: DollarSign
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '-2.1%',
      trend: 'down' as const,
      icon: Target
    },
    {
      title: 'Feature Adoption',
      value: '68%',
      change: '+15.7%',
      trend: 'up' as const,
      icon: TrendingUp
    }
  ]

  const insights = [
    {
      type: 'warning',
      title: 'Conversion Rate Declining',
      description: 'Your conversion rate has dropped 2.1% this month. Consider A/B testing the checkout flow.',
      priority: 'High'
    },
    {
      type: 'success',
      title: 'Feature Adoption Surging',
      description: 'New dashboard feature shows 68% adoption rate, exceeding target by 18%.',
      priority: 'Medium'
    },
    {
      type: 'info',
      title: 'Market Opportunity',
      description: 'Competitor analysis shows 25% market share opportunity in mobile segment.',
      priority: 'Low'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="metric-card">
          <h3 className="text-lg font-semibold mb-4">User Growth</h3>
          <Chart type="line" />
        </div>
        
        <div className="metric-card">
          <h3 className="text-lg font-semibold mb-4">Revenue by Source</h3>
          <Chart type="doughnut" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="metric-card lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Feature Performance</h3>
          <Chart type="bar" />
        </div>

        {/* AI Insights */}
        <div className="metric-card">
          <h3 className="text-lg font-semibold mb-4">AI Insights</h3>
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div key={index} className="p-3 bg-dark-bg rounded-lg border border-dark-border">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {insight.type === 'warning' && <AlertCircle className="w-4 h-4 text-yellow-500" />}
                    {insight.type === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
                    {insight.type === 'info' && <TrendingUp className="w-4 h-4 text-blue-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark-text">{insight.title}</p>
                    <p className="text-xs text-dark-textSecondary mt-1">{insight.description}</p>
                    <span className={`text-xs px-2 py-1 rounded mt-2 inline-block ${
                      insight.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                      insight.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {insight.priority} Priority
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}