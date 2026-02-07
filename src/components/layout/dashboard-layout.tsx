import { Outlet } from 'react-router-dom'
import { DashboardSidebar, DashboardTopNav, useSidebar, SidebarProvider } from './dashboard-sidebar'

export function DashboardLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background">
        <DashboardSidebar />
        <DashboardLayoutContent />
      </div>
    </SidebarProvider>
  )
}

function DashboardLayoutContent() {
  const { collapsed } = useSidebar()
  return (
    <div className={collapsed ? 'lg:pl-[72px]' : 'lg:pl-[240px]'}>
      <DashboardTopNav />
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}
