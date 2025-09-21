import React from 'react'
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: LucideIcon
}

export function MetricCard({ title, value, change, trend, icon: Icon }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-dark-bg rounded-lg">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        <div className={`flex items-center space-x-1 text-sm ${
          trend === 'up' ? 'text-green-400' : 'text-red-400'
        }`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{change}</span>
        </div>
      </div>
      
      <div>
        <p className="text-2xl font-bold text-dark-text mb-1">{value}</p>
        <p className="text-sm text-dark-textSecondary">{title}</p>
      </div>
    </div>
  )
}