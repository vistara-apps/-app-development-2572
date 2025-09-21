import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import DataSources from './pages/DataSources'
import DecisionModels from './pages/DecisionModels'
import Reports from './pages/Reports'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/data-sources" element={<DataSources />} />
        <Route path="/decision-models" element={<DecisionModels />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </AppShell>
  )
}

export default App