import { Link } from 'react-router-dom'

type BackLinkProps = {
  to: string
  children: string
}

export const BackLink = ({ to, children }: BackLinkProps) => (
  <Link
    to={to}
    className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
  >
    {children}
  </Link>
)
