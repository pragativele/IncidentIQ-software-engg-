import { Routes, Route } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import IncidentsPage from './pages/IncidentsPage'
import IncidentDetailPage from './pages/IncidentDetailPage'
import IncidentCreatePage from './pages/IncidentCreatePage'
import IncidentUpdatePage from './pages/IncidentUpdatePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/incidents" element={<IncidentsPage />} />
      <Route path="/incidents/new" element={<IncidentCreatePage />} />
      <Route path="/incidents/:id" element={<IncidentDetailPage />} />
      <Route path="/incidents/:id/edit" element={<IncidentUpdatePage />} />
    </Routes>
  )
}

export default App