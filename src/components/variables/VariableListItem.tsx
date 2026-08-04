import { Link } from 'react-router-dom'
import { buildPath } from '@/constants/Routes'
import type { VehicleVariableItem } from '@/lib/api/types/nhtsa'

type VariableListItemProps = {
  variable: VehicleVariableItem
}

export const VariableListItem = ({ variable }: VariableListItemProps) => (
  <li>
    <Link
      to={buildPath.variableDetails(variable.ID)}
      className="flex flex-col gap-1 px-3 py-3 transition-colors hover:bg-muted/50"
    >
      <span className="text-sm font-medium">{variable.Name}</span>
      <span className="text-xs text-muted-foreground">
        ID: {variable.ID}
        {variable.GroupName ? ` · ${variable.GroupName}` : ''}
      </span>
    </Link>
  </li>
)
