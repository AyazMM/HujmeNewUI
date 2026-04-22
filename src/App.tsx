import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SearchResults from './pages/SearchResults'
import PackageDetail from './pages/PackageDetail'
import Compare from './pages/Compare'
import ThemePreview, { ThemeIndex } from './pages/ThemePreview'

import ProtectedRoute from './components/auth/ProtectedRoute'
import AgentLayout from './pages/agent/AgentLayout'
import AgentLogin from './pages/agent/AgentLogin'
import AgentRegister from './pages/agent/AgentRegister'
import Dashboard from './pages/agent/Dashboard'
import AddPackage from './pages/agent/AddPackage'
import BookingsManagement from './pages/agent/BookingsManagement'
import Documents from './pages/agent/Documents'
import Profile from './pages/agent/Profile'
import BankAccounts from './pages/agent/BankAccounts'
import Subscriptions from './pages/agent/Subscriptions'
import LocationConfig from './pages/agent/LocationConfig'
import Notifications from './pages/agent/Notifications'

export default function App() {
  return (
    <Routes>
      {/* Customer-facing pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/package/:id" element={<PackageDetail />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/theme/all" element={<ThemeIndex />} />
      <Route path="/theme/:theme" element={<ThemePreview />} />

      {/* Agent public pages */}
      <Route path="/agent/login" element={<AgentLogin />} />
      <Route path="/agent/register" element={<AgentRegister />} />

      {/* Agent dashboard (protected) */}
      <Route path="/agent" element={<ProtectedRoute allowedRoles={["AGENT"]}><AgentLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="packages/new" element={<AddPackage />} />
        <Route path="bookings" element={<BookingsManagement />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="documents" element={<Documents />} />
        <Route path="profile" element={<Profile />} />
        <Route path="bank-accounts" element={<BankAccounts />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="config" element={<LocationConfig />} />
      </Route>
    </Routes>
  )
}
