import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const MetricCard = ({ title, value, change, trend, icon: Icon, color }) => {
  const colorClasses = {
    blue: 'text-blue-400 bg-blue-500/20',
    green: 'text-green-400 bg-green-500/20',
    purple: 'text-purple-400 bg-purple-500/20',
    orange: 'text-orange-400 bg-orange-500/20'
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
        
        <div className="flex items-center space-x-1">
          {trend === 'up' ? (
            <TrendingUp className="h-4 w-4 text-green-400" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-400" />
          )}
          <span className={`text-sm font-medium ${
            trend === 'up' ? 'text-green-400' : 'text-red-400'
          }`}>
            {change}
          </span>
        </div>
      </div>
      
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-dark-text-primary">{value}</h3>
        <p className="text-dark-text-secondary text-sm mt-1">{title}</p>
      </div>
    </div>
  )
}

export default MetricCard