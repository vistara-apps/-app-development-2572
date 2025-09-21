import React, { useState } from 'react'
import { FileText, Download, Share, Plus, Calendar, Filter } from 'lucide-react'

const Reports = () => {
  const [reports] = useState([
    {
      id: 1,
      name: 'Weekly Product Performance',
      type: 'Performance Report',
      generatedAt: '2024-01-15',
      status: 'completed',
      format: 'PDF',
      size: '2.4 MB'
    },
    {
      id: 2,
      name: 'Feature Adoption Analysis',
      type: 'Feature Analysis',
      generatedAt: '2024-01-12',
      status: 'completed',
      format: 'PDF',
      size: '1.8 MB'
    },
    {
      id: 3,
      name: 'User Behavior Insights',
      type: 'User Analytics',
      generatedAt: '2024-01-10',
      status: 'completed',
      format: 'PDF',
      size: '3.1 MB'
    },
    {
      id: 4,
      name: 'Monthly Executive Summary',
      type: 'Executive Report',
      generatedAt: '2024-01-08',
      status: 'generating',
      format: 'PDF',
      size: 'Pending'
    }
  ])

  const templates = [
    { name: 'Performance Dashboard', description: 'Key metrics and KPIs overview' },
    { name: 'Feature Analysis', description: 'Feature usage and adoption patterns' },
    { name: 'User Journey Report', description: 'User flow and conversion analysis' },
    { name: 'A/B Test Results', description: 'Experiment outcomes and insights' }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-500/20'
      case 'generating': return 'text-yellow-400 bg-yellow-500/20'
      case 'failed': return 'text-red-400 bg-red-500/20'
      default: return 'text-blue-400 bg-blue-500/20'
    }
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Reports</h1>
          <p className="mt-2 text-dark-text-secondary">
            Generate and manage automated reports
          </p>
        </div>
        
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-dark-text-primary">Recent Reports</h2>
        
        <div className="space-y-3">
          {reports.map((report) => (
            <div key={report.id} className="card p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-400" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-dark-text-primary">{report.name}</h3>
                    <p className="text-dark-text-secondary">{report.type}</p>
                    
                    <div className="flex items-center space-x-4 mt-2 text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4 text-dark-text-secondary" />
                        <span className="text-dark-text-secondary">{report.generatedAt}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                      <span className="text-dark-text-secondary">{report.format}</span>
                      <span className="text-dark-text-secondary">{report.size}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mt-4 lg:mt-0">
                  <button className="btn-secondary flex items-center space-x-2">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                  <button className="btn-secondary">
                    <Share className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Templates */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-dark-text-primary">Report Templates</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((template, index) => (
            <div key={index} className="card p-6 hover:bg-dark-border/50 transition-colors cursor-pointer">
              <h3 className="text-lg font-semibold text-dark-text-primary mb-2">{template.name}</h3>
              <p className="text-dark-text-secondary mb-4">{template.description}</p>
              <button className="btn-primary w-full">
                Generate Report
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reports