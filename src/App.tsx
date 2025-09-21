import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { DataSources } from './components/DataSources'
import { DecisionModels } from './components/DecisionModels'
import { OutcomeTracking } from './components/OutcomeTracking'

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard')

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />
      case 'data-sources':
        return <DataSources />
      case 'decision-models':
        return <DecisionModels />
      case 'outcome-tracking':
        return <OutcomeTracking />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppShell activeSection={activeSection} onSectionChange={setActiveSection}>
      {renderContent()}
    </AppShell>
  )
}