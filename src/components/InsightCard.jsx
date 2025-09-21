import React from 'react'
import { AlertCircle, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react'

const InsightCard = ({ title, description, type, confidence, action }) => {
  const getIcon = () => {
    switch (type) {
      case 'positive':
        return <CheckCircle className="h-5 w-5 text-green-400" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-400" />
      case 'critical':
        return <AlertCircle className="h-5 w-5 text-red-400" />
      default:
        return <AlertCircle className="h-5 w-5 text-blue-400" />
    }
  }

  const getBorderColor = () => {
    switch (type) {
      case 'positive':
        return 'border-l-green-400'
      case 'warning':
        return 'border-l-yellow-400'
      case 'critical':
        return 'border-l-red-400'
      default:
        return 'border-l-blue-400'
    }
  }

  return (
    <div className={`card border-l-4 ${getBorderColor()} p-4`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-dark-text-primary">{title}</h4>
            <span className="text-xs px-2 py-1 bg-dark-border rounded-full text-dark-text-secondary">
              {confidence}
            </span>
          </div>
          
          <p className="text-sm text-dark-text-secondary leading-relaxed">
            {description}
          </p>
          
          <div className="pt-2 border-t border-dark-border">
            <button className="flex items-center space-x-2 text-sm text-primary hover:text-blue-400 transition-colors">
              <span>{action}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InsightCard