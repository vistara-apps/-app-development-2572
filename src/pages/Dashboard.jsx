import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Target, 
  Plus,
  MoreHorizontal,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import MetricCard from '../components/MetricCard'
import ChartWidget from '../components/ChartWidget'
import InsightCard from '../components/InsightCard'
import { mockData } from '../data/mockData'

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('7d')

  const metrics = [
    {
      title: 'Active Users',
      value: '24,567',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Feature Adoption',
      value: '78.2%',
      change: '+5.1%',
      trend: 'up',
      icon: Target,
      color: 'green'
    },
    {
      title: 'Revenue Impact',
      value: '$127K',
      change: '-2.3%',
      trend: 'down',
      icon: TrendingUp,
      color: 'purple'
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+0.8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'orange'
    }
  ]

  const insights = [
    {
      title: 'User Engagement Spike Detected',
      description: 'Mobile app usage increased 45% after the new onboarding flow launch.',
      type: 'positive',
      confidence: 'High',
      action: 'Consider expanding this pattern to web platform'
    },
    {
      title: 'Feature Usage Anomaly',
      description: 'Premium feature usage dropped 12% in enterprise accounts.',
      type: 'warning',
      confidence: 'Medium',
      action: 'Investigate potential UX issues'
    },
    {
      title: 'Churn Risk Identified',
      description: 'ML model identified 23 accounts at high risk of churning next month.',
      type: 'critical',
      confidence: 'High',
      action: 'Trigger customer success outreach'
    }
  ]

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Product Analytics Dashboard</h1>
          <p className="mt-2 text-dark-text-secondary">
            AI-powered insights for data-driven product decisions
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-dark-surface border border-dark-border rounded-md px-3 py-2 text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add Widget</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget
          title="User Growth Trend"
          type="line"
          data={mockData.userGrowth}
          height={300}
        />
        
        <ChartWidget
          title="Feature Usage"
          type="bar"
          data={mockData.featureUsage}
          height={300}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartWidget
          title="Revenue by Segment"
          type="pie"
          data={mockData.revenueSegment}
          height={250}
        />
        
        <ChartWidget
          title="Conversion Funnel"
          type="bar"
          data={mockData.conversionFunnel}
          height={250}
        />
        
        <ChartWidget
          title="Monthly Retention"
          type="line"
          data={mockData.retention}
          height={250}
        />
      </div>

      {/* AI Insights */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-dark-text-primary">AI-Generated Insights</h2>
          <button className="text-primary hover:text-blue-400 text-sm font-medium">
            View All Insights
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {insights.map((insight, index) => (
            <InsightCard key={index} {...insight} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard