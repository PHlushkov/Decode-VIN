import { Outlet } from 'react-router-dom'
import { AppHeader } from '@/components/layout/AppHeader'

export const AppLayout = () => (
  <div className="min-h-svh bg-background text-foreground">
    <AppHeader />
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <Outlet />
    </div>
  </div>
)
