import { NavLink } from 'react-router-dom'
import { APP_NAME } from '@/constants/app'
import { PATH } from '@/constants/Routes'
import { cn } from '@/lib/utils'

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  cn(
    'text-sm transition-colors hover:text-foreground',
    isActive ? 'font-medium text-foreground' : 'text-muted-foreground',
  )

export const AppHeader = () => (
  <header className="border-b border-border">
    <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-4">
      <NavLink
        to={PATH.HOME}
        className="text-base font-semibold tracking-tight"
      >
        {APP_NAME}
      </NavLink>
      <nav aria-label="Main navigation" className="flex items-center gap-4">
        <NavLink to={PATH.HOME} className={navLinkClassName} end>
          Home
        </NavLink>
        <NavLink to={PATH.VARIABLES} className={navLinkClassName}>
          Variables
        </NavLink>
      </nav>
    </div>
  </header>
)
