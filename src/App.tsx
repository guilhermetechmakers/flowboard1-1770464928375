import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { ForgotPasswordPage } from '@/pages/forgot-password'
import { VerifyEmailPage } from '@/pages/verify-email'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { DashboardOverview } from '@/pages/dashboard-overview'
import { DashboardProjects } from '@/pages/dashboard-projects'
import { DashboardUsers } from '@/pages/dashboard-users'
import { BoardPage } from '@/pages/board'
import { TemplatesPage } from '@/pages/templates'
import { ImportExportPage } from '@/pages/import-export'
import { SettingsPage } from '@/pages/settings'
import { AdminDashboard } from '@/pages/admin-dashboard'
import { ProfilePage } from '@/pages/profile'
import { CheckoutPage } from '@/pages/checkout'
import { BillingPage } from '@/pages/billing'
import { TermsPage } from '@/pages/terms'
import { PrivacyPage } from '@/pages/privacy'
import { NotFoundPage } from '@/pages/not-found'
import { ServerErrorPage } from '@/pages/server-error'
import { AboutPage } from '@/pages/about'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/demo" element={<Navigate to="/" replace />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="projects" element={<DashboardProjects />} />
            <Route path="templates" element={<TemplatesPage />} />
            <Route path="import" element={<ImportExportPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="users" element={<DashboardUsers />} />
            <Route path="billing" element={<BillingPage />} />
            <Route path="admin" element={<AdminDashboard />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="/board/:boardId" element={<BoardPage />} />

          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/500" element={<ServerErrorPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  )
}

export default App
