import { useState } from 'react'
import { Pagination } from '@/components/shared/Pagination'
import { VariableListItem } from '@/components/variables/VariableListItem'
import { PAGINATION } from '@/constants/pagination'
import type { VehicleVariableItem } from '@/lib/api/types/nhtsa'
import { paginateItems } from '@/lib/utils/pagination'

type VariablesListProps = {
  variables: VehicleVariableItem[]
}

export const VariablesList = ({ variables }: VariablesListProps) => {
  const [page, setPage] = useState(1)

  const pagination = paginateItems(
    variables,
    page,
    PAGINATION.VARIABLES_PAGE_SIZE,
  )

  return (
    <div className="flex flex-col gap-4">
      <ul className="divide-y divide-border rounded-lg border border-border">
        {pagination.items.map((variable) => (
          <VariableListItem key={variable.ID} variable={variable} />
        ))}
      </ul>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
        pageSize={pagination.pageSize}
        hasPreviousPage={pagination.hasPreviousPage}
        hasNextPage={pagination.hasNextPage}
        onPageChange={setPage}
      />
    </div>
  )
}
