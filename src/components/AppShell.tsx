import React from 'react'
import { BarChart3, Database, Brain, Target, Settings, Bell, Search, User } from 'lucide-react'

interface AppShellProps {
  children: React.ReactNode
  activeSection: string
  onSectionChange: (section: string) => void
}

export function AppShell({ children, activeSection, onSectionChange }: AppShellProps) {
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'data-sources', label: 'Data Sources', icon: Database },
    { id: 'decision-models', label: 'Decision Models', icon: Brain },
    { id: 'outcome-tracking', label: 'Outcome Tracking', icon: Target },
  ]

  return (
    <div className="flex h-screen bg-dark-bg text-dark-text">
      {/* Sidebar */}
      <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-dark-border">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold">DeciSmart</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => onSectionChange(item.id)}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              )
            })}
          </div>

          <div className="mt-8 pt-8 border-t border-dark-border">
            <div className="sidebar-item">
              <Settings className="w-5 h-5 mr-3" />
              <span className="text-sm font-medium">Settings</span>
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-dark-surface border-b border-dark-border flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-semibold">Product Analytics</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-textSecondary" />
              <input
                type="text"
                placeholder="Search insights..."
                className="w-80 pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-sm focus:outline-none focus:border-accent"
              />
            </div>
            <button className="p-2 hover:bg-dark-bg rounded-lg">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-dark-bg rounded-lg">
              <User className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}